/*
  카원 공용 견적 계산기
  --------------------
  2026-12-28 · 구성별 기본가, 복수 선행 품목, 외장·구동·내장 제한 지원
  제조사 가격 및 조건은 cars.js에서 관리합니다.
*/


/* Supabase 연결 정보: 아래 두 값만 바꾸세요 */
const SUPABASE_URL = "https://ugnfrdbqqvfwnxcmlhnp.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_HYUeFJMb-bRHLNJAEbiMHw_5K4IJzq5";

const supabaseClient =
  window.supabase &&
  !SUPABASE_URL.startsWith("여기에_") &&
  !SUPABASE_PUBLISHABLE_KEY.startsWith("여기에_")
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
    : null;

const $ = id => document.getElementById(id);

const params = new URLSearchParams(window.location.search);
const carId = params.get("car") || "sorento";
const requestedSeat = params.get("seat");
const CAR = window.CAR_DATA ? window.CAR_DATA[carId] : null;

if (!CAR) {
  $("estimatePage").style.display = "none";
  $("errorBox").style.display = "block";
  throw new Error(`CAR_DATA에 "${carId}" 차량이 없습니다.`);
}

const firstEngine = CAR.engines[0]?.id || null;

const state = {
  engine: firstEngine,
  drive: null,
  seat: null,
  trim: null,
  color: null,
  options: new Set(),
  extra: {}
};

resetDependentSelections(requestedSeat);

function won(number) {
  return Number(number || 0).toLocaleString("ko-KR") + "원";
}

function plusWon(number) {
  return number > 0 ? "+" + won(number) : won(number);
}

// 조건이 겹쳐도 기본가격을 한 번만 교체합니다. 등록된 순서로 평가합니다.
function withCurrentPrice(item) {
  const rule = item.priceRules?.find(r =>
    (!r.drives || r.drives.includes(state.drive)) &&
    (!r.extra || Object.entries(r.extra).every(
      ([key, ids]) => ids.includes(state.extra[key])
    )) &&
    (!r.anyOptions || r.anyOptions.some(id => state.options.has(id)))
  );
  if (!rule) return item;
  return { ...item, price: rule.price, sub: rule.sub ?? item.sub };
}

function defaultColorId(colors) {
  return (colors.find(c => c.price === 0) || colors[0])?.id ?? null;
}

function requiredOptions(item) {
  return item.requiresAll || (item.requires ? [item.requires] : []);
}

function getItem(list, id) {
  return (list || []).find(item => item.id === id);
}

function getCurrentDrives() {
  return (
    CAR.drivesByEngineAndSeat?.[state.engine]?.[state.seat] ||
    CAR.drivesBySeat?.[state.seat] ||
    CAR.drivesByEngine?.[state.engine] ||
    CAR.drives ||
    []
  ).filter(matchesExtraCondition).map(item => ({
    ...item,
    price: item.priceByTrim?.[state.trim] ?? item.priceBySeat?.[state.seat] ?? item.price
  }));
}

function getCurrentSeats() {
  return (
    CAR.seatsByEngine?.[state.engine] ||
    CAR.seats ||
    []
  );
}

function getCurrentTrims() {
  return (
    CAR.trimsByEngineAndSeat?.[state.engine]?.[state.seat] ||
    CAR.trimsBySeat?.[state.seat] ||
    CAR.trimsByEngine?.[state.engine] ||
    CAR.trims ||
    []
  ).map(withCurrentPrice);
}

function getExtraGroups() {
  return CAR.extraChoiceGroups || [];
}

function matchesExtraCondition(item) {
  if (item.allowedTrims && !item.allowedTrims.includes(state.trim)) return false;
  if (item.excludedTrims?.includes(state.trim)) return false;
  if (item.allowedDrives && !item.allowedDrives.includes(state.drive)) return false;
  if (item.allowedColors && !item.allowedColors.includes(state.color)) return false;
  if (item.excludedColors?.includes(state.color)) return false;
  if (item.withOptions && !item.withOptions.every(id => state.options.has(id))) return false;
  if (item.withoutOptions?.some(id => state.options.has(id))) return false;
  if (
    item.allowedEngines &&
    !item.allowedEngines.includes(state.engine)
  ) {
    return false;
  }

  if (
    item.allowedSeats &&
    !item.allowedSeats.includes(state.seat)
  ) {
    return false;
  }

  if (item.allowedExtra) {
    for (const [groupId, allowed] of Object.entries(item.allowedExtra)) {
      const values = Array.isArray(allowed) ? allowed : [allowed];
      if (!values.includes(state.extra[groupId])) {
        return false;
      }
    }
  }

  if (item.excludedWhen) {
    const excluded = item.excludedWhen.some(rule => {
      if (rule.engine && rule.engine !== state.engine) {
        return false;
      }

      if (rule.extra) {
        return Object.entries(rule.extra).every(
          ([groupId, value]) => state.extra[groupId] === value
        );
      }

      return true;
    });

    if (excluded) return false;
  }

  return true;
}

function getExtraGroupItems(group) {
  return (group.items || []).filter(matchesExtraCondition);
}

function normalizeExtraSelections() {
  // 앞 그룹 변경이 뒷 그룹 조건에 영향을 줄 수 있어 두 번 정규화합니다.
  for (let pass = 0; pass < 2; pass++) {
    getExtraGroups().forEach(group => {
      const available = getExtraGroupItems(group);

      if (
        !available.some(
          item => item.id === state.extra[group.id]
        )
      ) {
        state.extra[group.id] =
          available[0]?.id || null;
      }
    });
  }
}

function getSelectedExtraItems() {
  return getExtraGroups()
    .map(group => {
      const item = getItem(
        getExtraGroupItems(group),
        state.extra[group.id]
      );

      return item
        ? { group, item }
        : null;
    })
    .filter(Boolean);
}

function getRawCurrentOptions() {
  return (
    CAR.optionsByEngineAndSeat?.[state.engine]?.[state.seat]?.[state.trim] ||
    CAR.optionsBySeat?.[state.seat]?.[state.trim] ||
    CAR.optionsByEngine?.[state.engine]?.[state.trim] ||
    CAR.options?.[state.trim] ||
    []
  ).filter(matchesExtraCondition).map(item => ({
    ...item,
    price: item.priceByTrim?.[state.trim] ?? item.priceBySeat?.[state.seat] ?? item.price
  })).map(withCurrentPrice);
}

function getCurrentOptions() {
  const raw = getRawCurrentOptions();
  const includedIds = getIncludedOptionIds(raw, state.options);
  return raw.filter(item => !includedIds.has(item.id));
}

function getIncludedOptionIds(raw, selected) {
  const includedIds = new Set();
  raw.forEach(item => {
    if (
      selected.has(item.id) &&
      Array.isArray(item.includes)
    ) {
      item.includes.forEach(id => includedIds.add(id));
    }
  });
  return includedIds;
}

function pruneOptionSelections(raw, selected) {
  const byId = new Map(raw.map(item => [item.id, item]));
  // 연쇄적으로 선행 옵션을 잃은 항목까지 제거합니다.
  let removed;
  do {
    removed = false;
    const included = getIncludedOptionIds(raw, selected);
    for (const id of selected) {
      const item = byId.get(id);
      if (
        !item ||
        included.has(id) ||
        requiredOptions(item).some(req => !selected.has(req) && !included.has(req))
      ) {
        selected.delete(id);
        removed = true;
      }
    }
  } while (removed);
}

function selectOptionWithRequirements(optionId) {
  const raw = getRawCurrentOptions();
  const byId = new Map(raw.map(item => [item.id, item]));
  const next = new Set(state.options);
  const visiting = new Set();
  const conflicts = (item, other) =>
    item.excludes?.includes(other.id) || other.excludes?.includes(item.id);

  function add(id) {
    if (next.has(id) || getIncludedOptionIds(raw, next).has(id)) return true;
    const item = byId.get(id);
    if (!item || visiting.has(id)) return false;

    visiting.add(id);
    for (const selectedId of next) {
      const other = byId.get(selectedId);
      if (other && conflicts(item, other)) next.delete(selectedId);
    }

    for (const req of requiredOptions(item)) {
      if (!add(req)) return false;
    }
    for (const selectedId of next) {
      const other = byId.get(selectedId);
      if (other && conflicts(item, other)) return false;
    }
    visiting.delete(id);
    next.add(id);
    return true;
  }

  // 조합을 완성할 수 없으면 기존 선택을 그대로 둡니다.
  if (!add(optionId)) return null;
  pruneOptionSelections(raw, next);
  if (!next.has(optionId)) return null;

  const addedRequirements = [...next].filter(id =>
    id !== optionId && !state.options.has(id)
  ).map(id => byId.get(id).name);
  state.options = next;
  return addedRequirements;
}

function normalizeSelectedOptions() {
  const raw = getRawCurrentOptions();

  const selectedColor = getAvailableColors().find(
    color => color.id === state.color
  );

  if (selectedColor?.excludesOptions) {
    selectedColor.excludesOptions.forEach(id => {
      state.options.delete(id);
    });
  }

  [...state.options].forEach(id => {
    const option = raw.find(item => item.id === id);
    if (option?.excludesColors?.includes(state.color)) {
      state.options.delete(id);
    }
  });
  pruneOptionSelections(raw, state.options);
}

function getAvailableColors() {
  return (CAR.colors || []).filter(color => {
    if (color.allowedEngines && !color.allowedEngines.includes(state.engine)) {
      return false;
    }
    if (color.allowedSeats && !color.allowedSeats.includes(state.seat)) {
      return false;
    }
    if (color.allowedTrims && !color.allowedTrims.includes(state.trim)) {
      return false;
    }
    if (color.excludedTrims && color.excludedTrims.includes(state.trim)) {
      return false;
    }
    return true;
  }).map(color => ({
    ...color,
    // 같은 외장색도 승차 정원에 따라 공식 추가금이 다른 차종을 지원합니다.
    price: color.priceBySeat?.[state.seat] ?? color.price
  }));
}

function resetDependentSelections(preferredSeat = null) {
  const seats = getCurrentSeats();

  if (
    preferredSeat &&
    seats.some(item => item.id === preferredSeat)
  ) {
    state.seat = preferredSeat;
  } else if (
    !state.seat ||
    !seats.some(item => item.id === state.seat)
  ) {
    state.seat = seats[0]?.id || null;
  }

  const trims = getCurrentTrims();
  state.trim = trims[0]?.id || null;
  const drives = getCurrentDrives();
  state.drive = drives[0]?.id || null;

  state.options.clear();
  state.extra = {};

  const colors = getAvailableColors();
  state.color = defaultColorId(colors);

  normalizeExtraSelections();
  normalizeSelectedOptions();
}

function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");

  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 2400);
}


function normalizeEstimateNavigation() {
  const back = $("backToCars");
  if (back) {
    back.href = new URL("cars.html", window.location.href).href;
  }
}

function loadVehicleInfo() {
  document.title = `카원 | ${CAR.displayName} 공식견적`;

  $("pageTitle").textContent = `${CAR.displayName} 견적`;
  $("summaryTitle").textContent = `내 ${CAR.displayName.replace(/^\d{4}\s*/, "")} 견적`;

  $("vehicleBrand").textContent = CAR.brand;
  $("vehicleTitle").textContent = CAR.name;
  $("vehicleYear").textContent = CAR.year || "";
  $("vehicleType").textContent = CAR.type || "";

  $("engineHelp").textContent = CAR.engineHelp || "";
  $("trimHelp").textContent = CAR.trimHelp || "";

  $("vehiclePlaceholderTitle").textContent = `${CAR.displayName} 차량 이미지 영역`;

  const image = $("vehicleImage");
  const placeholder = $("vehiclePlaceholder");

  image.alt = CAR.displayName;

  /*
    핵심 수정:
    estimate.html의 초기 src=""에서 발생할 수 있는 onerror와
    display:none 잔류 문제를 막기 위해 이벤트를 JS에서 먼저 연결하고
    마지막에 실제 차량 이미지 src를 할당합니다.
  */
  image.onload = function () {
    this.style.display = "block";

    if (placeholder) {
      placeholder.style.display = "none";
    }
  };

  image.onerror = function () {
    this.style.display = "none";

    if (placeholder) {
      placeholder.style.display = "block";
    }
  };

  image.style.display = "block";

  if (placeholder) {
    placeholder.style.display = "block";
  }

  const imagePath = String(CAR.image || "").replace(/^\.\//, "");

  if (imagePath) {
    image.src = imagePath;
  } else {
    image.removeAttribute("src");
    image.style.display = "none";
  }

  const hiddenSections = new Set(CAR.hiddenSections || []);

  [
    ["seat", "seatList"],
    ["trim", "trimList"]
  ].forEach(([key, id]) => {
    const card = $(id)?.closest(".card");
    if (card) {
      card.style.display =
        hiddenSections.has(key)
          ? "none"
          : "";
    }
  });
}

function renderSimpleChoices(containerId, items, stateKey) {
  const container = $(containerId);
  container.innerHTML = "";

  (items || []).forEach(item => {
    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "choice" + (state[stateKey] === item.id ? " active" : "");

    button.innerHTML = `
      <span class="choice-name">${item.name}</span>
      <span class="choice-sub">${item.sub || ""}</span>
      ${item.price ? `<span class="choice-price">${plusWon(item.price)}</span>` : ""}
    `;

    button.addEventListener("click", () => {
      const changed = state[stateKey] !== item.id;
      state[stateKey] = item.id;

      if (changed && stateKey === "engine") {
        resetDependentSelections(state.seat);
        toast("파워트레인이 변경되어 트림과 옵션을 새 기준으로 변경했습니다.");
      }

      if (changed && stateKey === "drive") {
        const requiredOption =
          item.requiresOptionByTrim?.[state.trim] ||
          item.requiresOption ||
          null;

        if (requiredOption) {
          const required = getRawCurrentOptions().find(
            option => option.id === requiredOption
          );

          if (required && !state.options.has(requiredOption)) {
            state.options.add(requiredOption);
            toast(`${required.name}을 함께 선택했습니다.`);
          }
        }
      }

      if (changed && stateKey === "seat") {
        const trims = getCurrentTrims();
        state.trim = trims[0]?.id || null;
        const drives = getCurrentDrives();
        if (!drives.some(drive => drive.id === state.drive)) {
          state.drive = drives[0]?.id || null;
        }

        state.options.clear();

        const colors = getAvailableColors();
        if (!colors.some(color => color.id === state.color)) {
          state.color = defaultColorId(colors);
        }

        normalizeExtraSelections();
        normalizeSelectedOptions();

        toast("인승이 변경되어 트림과 옵션을 새 기준으로 변경했습니다.");
      }

      renderAll();
    });

    container.appendChild(button);
  });
}


function createExtraSection(group) {
  const section = document.createElement("section");
  section.className = "card";
  section.dataset.caroneExtraSection = group.id;

  const head = document.createElement("div");
  head.className = "section-head";
  head.innerHTML = `
    <div class="step">${group.step || "•"}</div>
    <div>
      <h2>${group.title}</h2>
      <p class="section-sub">${group.help || ""}</p>
    </div>
  `;

  const grid = document.createElement("div");
  grid.className = "grid-select";

  getExtraGroupItems(group).forEach(item => {
    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "choice" +
      (state.extra[group.id] === item.id
        ? " active"
        : "");

    button.innerHTML = `
      <span class="choice-name">${item.name}</span>
      <span class="choice-sub">${item.sub || ""}</span>
      ${item.price
        ? `<span class="choice-price">+${won(item.price)}</span>`
        : ""}
    `;

    button.addEventListener("click", () => {
      const changed =
        state.extra[group.id] !== item.id;

      state.extra[group.id] = item.id;

      if (changed) {
        normalizeExtraSelections();
        normalizeSelectedOptions();
      }

      renderAll();
    });

    grid.appendChild(button);
  });

  section.append(head, grid);

  return section;
}

function renderExtraGroups() {
  document
    .querySelectorAll("[data-carone-extra-section]")
    .forEach(node => node.remove());

  const colorCard =
    $("colorList")?.closest(".card");

  const optionCard =
    $("optionList")?.closest(".card");

  if (!colorCard || !optionCard) return;

  getExtraGroups().forEach(group => {
    if (!getExtraGroupItems(group).length) return;
    const section =
      createExtraSection(group);

    if (group.position === "beforeColor") {
      colorCard.parentNode.insertBefore(
        section,
        colorCard
      );
    } else {
      optionCard.parentNode.insertBefore(
        section,
        optionCard
      );
    }
  });
}

function renderTrims() {
  const container = $("trimList");
  container.innerHTML = "";

  getCurrentTrims().forEach(item => {
    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "choice trim-item" + (state.trim === item.id ? " active" : "");

    button.innerHTML = `
      <div>
        <span class="choice-name">${item.name}</span>
        <span class="choice-sub">${item.sub || ""}</span>
      </div>
      <span class="trim-price">${won(item.price)}</span>
    `;

    button.addEventListener("click", () => {
      if (state.trim !== item.id) {
        state.trim = item.id;
        state.options.clear();

        const availableColors = getAvailableColors();
        if (!availableColors.some(color => color.id === state.color)) {
          state.color = defaultColorId(availableColors);
        }

        toast("트림이 변경되어 선택품목을 초기화했습니다.");
      }

      renderAll();
    });

    container.appendChild(button);
  });
}

function renderColors() {
  const container = $("colorList");
  container.innerHTML = "";

  getAvailableColors().forEach(item => {
    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "choice color-choice" + (state.color === item.id ? " active" : "");

    button.innerHTML = `
      <div class="swatch" style="background:${item.color || "#ddd"}"></div>
      <span class="choice-name">${item.name}</span>
      <span class="choice-sub">
        ${item.price ? "+" + won(item.price) : "추가금 없음"}
      </span>
    `;

    button.addEventListener("click", () => {
      state.color = item.id;

      if (Array.isArray(item.excludesOptions)) {
        let removed = false;
        item.excludesOptions.forEach(id => {
          if (state.options.has(id)) {
            state.options.delete(id);
            removed = true;
          }
        });

        if (removed) {
          toast(`${item.name}과 함께 선택할 수 없는 옵션을 해제했습니다.`);
        }
      }

      renderAll();
    });

    container.appendChild(button);
  });
}

function renderOptions() {
  const container = $("optionList");
  const list = getCurrentOptions();
  container.innerHTML = "";

  if (!list.length) {
    container.innerHTML =
      `<div class="empty-options">선택 가능한 옵션이 없습니다.</div>`;
    return;
  }

  list.forEach(item => {
    const selected = state.options.has(item.id);

    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "choice option-item" + (selected ? " active" : "");

    button.innerHTML = `
      <div>
        <span class="choice-name">${item.name}</span>
        ${item.note ? `<span class="dependency">${item.note}</span>` : ""}
      </div>
      <span class="option-price">${plusWon(item.price)}</span>
    `;

    button.addEventListener("click", () => {
      if (state.options.has(item.id)) {
        state.options.delete(item.id);
        const drive = getItem(getCurrentDrives(), state.drive);
        if ((drive?.requiresOptionByTrim?.[state.trim] || drive?.requiresOption) === item.id) {
          state.drive = getCurrentDrives()[0]?.id ?? null;
          toast("필수 품목을 해제해 기본 구동으로 변경했습니다.");
        }
      } else {
        const addedRequirements = selectOptionWithRequirements(item.id);
        if (addedRequirements === null) {
          toast("현재 구성에서는 선택할 수 없는 옵션입니다.");
          return;
        }
        if (addedRequirements.length) {
          toast(`${addedRequirements.join(", ")}을 함께 선택했습니다.`);
        }

        if (Array.isArray(item.excludesColors) && item.excludesColors.includes(state.color)) {
          const safeColors = getAvailableColors().filter(
            color => !item.excludesColors.includes(color.id)
          );
          const safeColor = getItem(safeColors, defaultColorId(safeColors));

          if (safeColor) {
            state.color = safeColor.id;
            toast(`${item.name}과 함께 선택할 수 없는 외장색을 해제했습니다.`);
          }
        }
      }

      renderAll();
    });

    container.appendChild(button);
  });
}

function calculateTax(total) {
  const vatIncluded = CAR.tax?.vatIncluded !== false;

  // 제조사 표시가격에 VAT가 포함된 경우 기존 카원 방식대로 공급가액을 과세표준으로 사용합니다.
  const taxBase = vatIncluded
    ? Math.floor(total / 1.1)
    : total;

  /*
    차량/파워트레인별 세금 메타데이터가 있으면 우선 사용합니다.
    Ray처럼 한 CAR_DATA 안에 승용/밴/EV가 섞인 차종을 안전하게 처리하기 위한 구조입니다.
  */
  const engineTax = CAR.taxByEngine?.[state.engine] || null;

  if (engineTax) {
    const rate =
      engineTax.rate ??
      CAR.tax?.rate ??
      0.07;

    const rawAcquisitionTax =
      Math.floor(taxBase * rate);

    let taxReduction = 0;

    switch (engineTax.reductionType) {
      case "light_passenger_750k":
        // 경형 비영업용 승용차: 최대 75만원 감면
        taxReduction =
          Math.min(rawAcquisitionTax, 750000);
        break;

      case "light_van_full":
        // 경형 승합/화물차: 현행 경형자동차 특례로 전액 면제
        taxReduction = rawAcquisitionTax;
        break;

      case "ev_1400k":
        // 전기자동차: 최대 140만원 감면
        // 경차 감면과 단순 합산하지 않습니다.
        taxReduction =
          Math.min(rawAcquisitionTax, 1400000);
        break;

      case "none":
      default:
        taxReduction = 0;
        break;
    }

    const acquisitionTax =
      Math.max(0, rawAcquisitionTax - taxReduction);

    return {
      rate,
      taxBase,
      rawAcquisitionTax,
      taxReduction,
      acquisitionTax,
      grandTotal: total + acquisitionTax
    };
  }

  // 일반 차량은 기존 CAR.tax 로직을 유지합니다.
  const rate = CAR.tax?.rate ?? 0.07;

  const rawAcquisitionTax =
    Math.floor(taxBase * rate);

  const isEV =
    Array.isArray(CAR.evEngineIds) &&
    CAR.evEngineIds.includes(state.engine);

  const isEcoTaxVehicle =
    Array.isArray(CAR.ecoTaxEngineIds) &&
    CAR.ecoTaxEngineIds.includes(state.engine);

  let taxReduction = 0;

  if (isEV) {
    taxReduction =
      Math.min(
        rawAcquisitionTax,
        CAR.evAcquisitionTaxReduction || 0
      );
  } else if (isEcoTaxVehicle) {
    taxReduction =
      Math.min(
        rawAcquisitionTax,
        CAR.ecoAcquisitionTaxReduction || 0
      );
  }

  const acquisitionTax =
    Math.max(0, rawAcquisitionTax - taxReduction);

  return {
    rate,
    taxBase,
    rawAcquisitionTax,
    taxReduction,
    acquisitionTax,
    grandTotal: total + acquisitionTax
  };
}

let currentEstimate = null;

function updateSummary() {
  const engine = getItem(CAR.engines, state.engine);
  const drive = getItem(getCurrentDrives(), state.drive);
  const seat = getItem(getCurrentSeats(), state.seat);
  const trim = getItem(getCurrentTrims(), state.trim);
  const color = getItem(getAvailableColors(), state.color);

  const currentOptions = getCurrentOptions();

  const selectedOptions =
    currentOptions.filter(option =>
      state.options.has(option.id)
    );
  const driveName = selectedOptions.find(o => o.driveLabel)?.driveLabel || drive?.name || "";
  const seatName = selectedOptions.find(o => o.seatLabel)?.seatLabel || seat?.name || "";

  const selectedExtras =
    getSelectedExtraItems();

  const extraPrice =
    selectedExtras.reduce(
      (sum, entry) =>
        sum + (entry.item.price || 0),
      0
    );

  const configPrice =
    (engine?.price || 0) +
    (drive?.price || 0) +
    (seat?.price || 0);

  const optionOnlyPrice =
    selectedOptions.reduce(
      (sum, item) => sum + (item.price || 0),
      0
    );

  const optionPrice =
    optionOnlyPrice + extraPrice;

  const selectedColorPrice =
    color?.priceBySeat?.[state.seat] ??
    color?.price ??
    0;

  const total =
    (trim?.price || 0) +
    configPrice +
    selectedColorPrice +
    optionPrice;

  const tax = calculateTax(total);

  currentEstimate = {
    carId,
    carName: CAR.displayName,
    engine: engine?.name || "",
    drive: driveName,
    seat: seatName,
    trim: trim?.name || "",
    color: color?.name || "",
    options: [
      ...selectedExtras.map(
        entry =>
          `${entry.group.summaryLabel || entry.group.title}: ${entry.item.name}`
      ),
      ...selectedOptions.map(item => item.name)
    ],
    vehiclePrice: total,
    acquisitionTax: tax.acquisitionTax,
    totalPrice: tax.grandTotal
  };

  $("sumEngine").textContent = engine?.name || "-";
  $("sumDrive").textContent = driveName || "-";
  $("sumSeat").textContent = seatName || "-";
  $("sumTrim").textContent = trim?.name || "-";
  $("sumColor").textContent = color?.name || "-";
  const summaryOptions = [
    ...selectedExtras.map(
      entry =>
        `${entry.group.summaryLabel || entry.group.title}: ${entry.item.name}`
    ),
    ...selectedOptions.map(item => item.name)
  ];

  $("sumOptions").textContent =
    summaryOptions.length
      ? summaryOptions.join(", ")
      : "없음";

  $("basePrice").textContent =
    won(trim?.price || 0);

  $("configPrice").textContent =
    plusWon(configPrice);

  $("colorPrice").textContent =
    plusWon(selectedColorPrice);

  $("optionPrice").textContent =
    plusWon(optionPrice);

  $("totalPrice").textContent =
    won(total);

  $("taxBasePrice").textContent =
    won(tax.taxBase);

  $("taxRate").textContent =
    `${(tax.rate * 100).toFixed(0)}%`;

  $("acquisitionTax").textContent =
    won(tax.acquisitionTax);

  $("grandTotal").textContent =
    won(tax.grandTotal);

  $("vehicleDescription").innerHTML =
    `${engine?.name || ""} · ${seatName} · ${driveName}` +
    (engine?.sub ? `<br>${engine.sub}` : "");
}


function openInquiryModal() {
  if (!currentEstimate) return;

  restoreInquiryFormUI();
  $("inquiryEstimatePreview").innerHTML = `
    <strong>${currentEstimate.carName} · ${currentEstimate.trim}</strong>
    ${currentEstimate.engine} · ${currentEstimate.drive} · ${currentEstimate.seat}<br>
    ${currentEstimate.color}<br>
    옵션: ${currentEstimate.options.length ? currentEstimate.options.join(", ") : "없음"}<br>
    차량가격: ${won(currentEstimate.vehiclePrice)}<br>
    예상 취득세: ${won(currentEstimate.acquisitionTax)}
  `;
  $("formError").textContent = "";
  $("formSuccess").style.display = "none";
  $("issuedInquiryCode").textContent = "-";
  $("submitInquiryBtn").style.display = "";
  $("submitInquiryBtn").disabled = false;
  $("submitInquiryBtn").textContent = "견적 문의 접수";
  $("inquiryModal").classList.add("open");
  $("inquiryModal").setAttribute("aria-hidden", "false");
}

function closeInquiryModal() {
  $("inquiryModal").classList.remove("open");
  $("inquiryModal").setAttribute("aria-hidden", "true");
}

function normalizePhone(value) {
  return value.replace(/[^0-9]/g, "");
}

async function submitEstimateInquiry(event) {
  event.preventDefault();

  const phone = $("inquiryPhone").value.trim();
  const region = $("inquiryRegion").value.trim();
  const pin = $("inquiryPin").value.trim();
  const pinConfirm = $("inquiryPinConfirm").value.trim();
  const privacyAgreed = $("privacyAgreed").checked;

  const errorBox = $("formError");
  const submitButton = $("submitInquiryBtn");

  errorBox.textContent = "";

  if (normalizePhone(phone).length < 10) {
    errorBox.textContent = "전화번호를 정확히 입력해주세요.";
    $("inquiryPhone").focus();
    return;
  }

  if (!region) {
    errorBox.textContent = "지역을 입력해주세요.";
    $("inquiryRegion").focus();
    return;
  }

  if (!/^\d{4,6}$/.test(pin)) {
    errorBox.textContent = "조회 비밀번호는 숫자 4~6자리로 입력해주세요.";
    $("inquiryPin").focus();
    return;
  }

  if (pin !== pinConfirm) {
    errorBox.textContent = "조회 비밀번호가 서로 일치하지 않습니다.";
    $("inquiryPinConfirm").focus();
    return;
  }

  if (!privacyAgreed) {
    errorBox.textContent = "개인정보 수집 및 이용에 동의해주세요.";
    return;
  }

  if (!supabaseClient) {
    errorBox.textContent = "Supabase 연결 정보가 아직 설정되지 않았습니다.";
    return;
  }

  if (!currentEstimate) {
    errorBox.textContent = "견적 정보를 불러오지 못했습니다.";
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "접수 중...";

  const rpcPayload = {
    p_phone: phone,
    p_region: region,
    p_car_id: currentEstimate.carId,
    p_car_name: currentEstimate.carName,
    p_engine: currentEstimate.engine,
    p_drive: currentEstimate.drive,
    p_seat: currentEstimate.seat,
    p_trim: currentEstimate.trim,
    p_color: currentEstimate.color,
    p_options: currentEstimate.options.join(", "),
    p_vehicle_price: currentEstimate.vehiclePrice,
    p_acquisition_tax: currentEstimate.acquisitionTax,
    p_total_price: currentEstimate.totalPrice,
    p_access_pin: pin
  };

  try {
    const { data, error } = await supabaseClient
      .rpc("create_estimate_inquiry", rpcPayload);

    if (error) {
      console.error("create_estimate_inquiry RPC error:", error);
      errorBox.textContent = "저장 오류: " + error.message;
      submitButton.disabled = false;
      submitButton.textContent = "견적 문의 접수";
      return;
    }

    const result = Array.isArray(data) ? data[0] : data;
    const inquiryCode =
      result?.inquiry_code ||
      result?.inquiryCode ||
      "발급 완료";

    $("issuedInquiryCode").textContent = inquiryCode;

    $("estimateInquiryForm")
      .querySelectorAll(
        ".form-label, .form-input, .pin-helper, .privacy-box, .privacy-check, .form-error"
      )
      .forEach(element => {
        element.style.display = "none";
      });

    submitButton.style.display = "none";
    $("formSuccess").style.display = "block";

  } catch (err) {
    console.error("Inquiry submit network error:", err);
    errorBox.textContent =
      "네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
    submitButton.disabled = false;
    submitButton.textContent = "견적 문의 접수";
  }
}

function restoreInquiryFormUI() {
  const form = $("estimateInquiryForm");

  form
    .querySelectorAll(
      ".form-label, .form-input, .pin-helper, .privacy-box, .privacy-check, .form-error"
    )
    .forEach(element => {
      element.style.display = "";
    });

  form.reset();
  $("formSuccess").style.display = "none";
  $("submitInquiryBtn").style.display = "";
  $("submitInquiryBtn").disabled = false;
  $("submitInquiryBtn").textContent = "견적 문의 접수";
  $("formError").textContent = "";
  $("issuedInquiryCode").textContent = "-";
}

function setupInquiryUI() {
  $("openInquiryBtn")?.addEventListener("click", openInquiryModal);
  $("inquiryClose")?.addEventListener("click", closeInquiryModal);
  $("inquiryBackdrop")?.addEventListener("click", closeInquiryModal);
  $("estimateInquiryForm")?.addEventListener("submit", submitEstimateInquiry);
}

function renderAll() {
  // 트림 전환 후 선택할 수 없는 구동과 필수 옵션 누락을 먼저 정리합니다.
  const drives = getCurrentDrives();
  const drive = getItem(drives, state.drive);
  if (!drive) {
    state.drive = drives[0]?.id ?? null;
  } else {
    const req = drive.requiresOptionByTrim?.[state.trim] || drive.requiresOption;
    if (req && !state.options.has(req)) {
      if (selectOptionWithRequirements(req) === null) {
        state.drive = drives[0]?.id ?? null;
      } else {
        toast("구동 방식에 필요한 선택품목을 함께 적용했습니다.");
      }
    }
  }
  normalizeExtraSelections();
  normalizeSelectedOptions();
  normalizeExtraSelections();
  renderSimpleChoices(
    "engineList",
    CAR.engines,
    "engine"
  );

  renderSimpleChoices(
    "driveList",
    getCurrentDrives(),
    "drive"
  );

  renderSimpleChoices(
    "seatList",
    getCurrentSeats(),
    "seat"
  );

  $("trimHelp").textContent =
    CAR.trimHelpByEngineAndSeat?.[state.engine]?.[state.seat] ||
    CAR.trimHelpBySeat?.[state.seat] ||
    CAR.trimHelpByEngine?.[state.engine] ||
    CAR.trimHelp ||
    "";

  renderTrims();
  renderColors();
  renderExtraGroups();
  renderOptions();
  updateSummary();
}

window.addEventListener("load", () => {
  normalizeEstimateNavigation();
  loadVehicleInfo();
  renderAll();
  setupInquiryUI();
});

normalizeEstimateNavigation();
