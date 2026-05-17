const conditions = [
  { id: "hypertension", label: "고혈압" },
  { id: "heart", label: "심장질환" },
  { id: "kidney", label: "신장질환" },
  { id: "liver", label: "간질환" },
  { id: "diabetes", label: "당뇨병" },
  { id: "asthma", label: "천식/COPD" },
  { id: "glaucoma", label: "녹내장" },
  { id: "prostate", label: "전립선비대/배뇨곤란" },
  { id: "ulcer", label: "위궤양/위장출혈" },
  { id: "anticoagulant", label: "항응고제 복용" }
];

const medicines = [
  {
    name: "이부프로펜, 나프록센 등 NSAID 진통소염제",
    category: "해열·진통·소염제",
    aliases: ["이부프로펜", "나프록센", "아스피린", "덱시부프로펜", "소염진통제", "진통제"],
    defaultRisk: "medium",
    warnings: {
      hypertension: "혈압을 올리거나 혈압약 효과를 떨어뜨릴 수 있어 복용 전 상담이 필요합니다.",
      heart: "심혈관 질환자는 심장 관련 위험이 커질 수 있어 임의 복용을 피해야 합니다.",
      kidney: "신장 혈류를 줄여 신장 기능을 악화시킬 수 있어 특히 주의가 필요합니다.",
      liver: "간경변 등 중증 간질환에서는 출혈·신장 악화 위험이 커질 수 있습니다.",
      asthma: "일부 천식 환자는 NSAID에 의해 호흡 증상이 악화될 수 있습니다.",
      ulcer: "위장 출혈이나 궤양 위험을 높일 수 있습니다.",
      anticoagulant: "와파린 등 항응고제와 함께 쓰면 출혈 위험이 커질 수 있습니다."
    }
  },
  {
    name: "아세트아미노펜",
    category: "해열·진통제",
    aliases: ["타이레놀", "아세트아미노펜", "아세트아미노펜정", "해열제", "진통제"],
    defaultRisk: "low",
    warnings: {
      liver: "간질환이 있거나 술을 자주 마시면 간 손상 위험이 커질 수 있어 복용 전 상담이 필요합니다.",
      anticoagulant: "와파린 복용자는 반복 복용 시 INR 변동 가능성이 있어 상담이 필요합니다."
    }
  },
  {
    name: "슈도에페드린, 페닐에프린 등 비충혈제거제",
    category: "코감기·비염약",
    aliases: ["슈도에페드린", "페닐에프린", "코감기약", "비염약", "코막힘약", "종합감기약"],
    defaultRisk: "high",
    warnings: {
      hypertension: "혈관을 수축시켜 혈압을 올릴 수 있어 고혈압 환자는 임의 복용을 피해야 합니다.",
      heart: "두근거림, 맥박 증가, 혈압 상승이 생길 수 있어 심장질환자는 상담이 필요합니다.",
      diabetes: "혈당 조절에 영향을 줄 수 있어 당뇨병 환자는 상담이 필요합니다.",
      glaucoma: "안압 상승 위험이 있어 녹내장 환자는 피하거나 상담해야 합니다.",
      prostate: "소변이 잘 나오지 않는 증상을 악화시킬 수 있습니다."
    }
  },
  {
    name: "디펜히드라민, 클로르페니라민 등 1세대 항히스타민제",
    category: "알레르기·감기약",
    aliases: ["디펜히드라민", "클로르페니라민", "항히스타민", "알레르기약", "콧물약", "수면유도제"],
    defaultRisk: "medium",
    warnings: {
      glaucoma: "항콜린 작용으로 안압 상승 위험이 있어 녹내장 환자는 상담이 필요합니다.",
      prostate: "배뇨곤란을 악화시킬 수 있습니다.",
      asthma: "가래가 끈적해지거나 호흡기 증상 평가를 흐릴 수 있어 상담이 필요합니다."
    }
  },
  {
    name: "제산제와 속쓰림약 중 나트륨·마그네슘·알루미늄 함유 제품",
    category: "소화제·제산제",
    aliases: ["제산제", "속쓰림약", "탄산수소나트륨", "수산화마그네슘", "수산화알루미늄", "마그네슘"],
    defaultRisk: "medium",
    warnings: {
      hypertension: "나트륨 함량이 높은 제품은 혈압 관리에 불리할 수 있습니다.",
      heart: "나트륨 부하가 심부전 등 심장질환 관리에 영향을 줄 수 있습니다.",
      kidney: "마그네슘·알루미늄 성분이 축적될 수 있어 신장질환자는 상담이 필요합니다."
    }
  },
  {
    name: "비스무트, 로페라미드 등 지사제",
    category: "설사약",
    aliases: ["비스무트", "로페라미드", "지사제", "설사약"],
    defaultRisk: "medium",
    warnings: {
      liver: "간질환이 있으면 약물 대사와 부작용 위험 때문에 상담이 필요합니다.",
      anticoagulant: "비스무트 제품은 살리실산염 관련 출혈 위험을 확인해야 합니다."
    }
  },
  {
    name: "니코틴 대체제",
    category: "금연보조제",
    aliases: ["니코틴껌", "니코틴패치", "금연보조제", "니코틴"],
    defaultRisk: "medium",
    warnings: {
      hypertension: "니코틴은 맥박과 혈압에 영향을 줄 수 있어 조절되지 않는 고혈압이면 상담이 필요합니다.",
      heart: "최근 심근경색, 부정맥, 협심증 등 심장질환이 있으면 의료진과 상의해야 합니다."
    }
  }
];

const riskLabel = {
  high: "피하거나 즉시 상담",
  medium: "복용 전 상담",
  low: "주의 확인"
};

const selected = new Set(JSON.parse(localStorage.getItem("selectedConditions") || "[]"));

const conditionChips = document.querySelector("#conditionChips");
const searchInput = document.querySelector("#searchInput");
const clearSearch = document.querySelector("#clearSearch");
const resetConditions = document.querySelector("#resetConditions");
const showAll = document.querySelector("#showAll");
const results = document.querySelector("#results");
const resultTemplate = document.querySelector("#resultTemplate");
const resultCount = document.querySelector("#resultCount");
const highRiskCount = document.querySelector("#highRiskCount");
const selectedCount = document.querySelector("#selectedCount");

function saveSelected() {
  localStorage.setItem("selectedConditions", JSON.stringify([...selected]));
}

function renderConditions() {
  conditionChips.innerHTML = "";
  conditions.forEach((condition) => {
    const button = document.createElement("button");
    button.className = "chip";
    button.type = "button";
    button.textContent = condition.label;
    button.setAttribute("aria-pressed", String(selected.has(condition.id)));
    button.addEventListener("click", () => {
      if (selected.has(condition.id)) {
        selected.delete(condition.id);
      } else {
        selected.add(condition.id);
      }
      saveSelected();
      renderConditions();
      renderResults();
    });
    conditionChips.append(button);
  });
}

function getMatches(item) {
  const matchedConditions = [...selected].filter((id) => item.warnings[id]);
  const query = searchInput.value.trim().toLowerCase();
  const searchable = [item.name, item.category, ...item.aliases].join(" ").toLowerCase();
  const queryMatches = !query || searchable.includes(query);
  return { matchedConditions, queryMatches };
}

function scoreRisk(item, matchedConditions) {
  if (!matchedConditions.length) return item.defaultRisk;
  if (item.defaultRisk === "high") return "high";
  const highRiskConditions = ["heart", "kidney", "glaucoma", "prostate", "ulcer", "anticoagulant"];
  return matchedConditions.some((id) => highRiskConditions.includes(id)) ? "high" : item.defaultRisk;
}

function renderResults(showEverything = false) {
  const rows = medicines
    .map((item) => ({ item, ...getMatches(item) }))
    .filter(({ item, matchedConditions, queryMatches }) => {
      if (showEverything) return true;
      if (!queryMatches) return false;
      if (!selected.size) return true;
      return matchedConditions.length > 0;
    });

  results.innerHTML = "";

  if (!rows.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "조건에 맞는 항목이 없습니다. 제품명 대신 성분명으로 검색하거나 선택한 질환을 줄여 보세요.";
    results.append(empty);
  }

  let highCount = 0;
  rows.forEach(({ item, matchedConditions }) => {
    const risk = scoreRisk(item, matchedConditions);
    if (risk === "high") highCount += 1;

    const node = resultTemplate.content.firstElementChild.cloneNode(true);
    node.querySelector(".category").textContent = item.category;
    node.querySelector("h3").textContent = item.name;
    node.querySelector(".aliases").textContent = `관련 검색어: ${item.aliases.join(", ")}`;

    const badge = node.querySelector(".risk-badge");
    badge.textContent = riskLabel[risk];
    badge.classList.add(`risk-${risk}`);

    const matched = node.querySelector(".matched");
    const matchedLabels = matchedConditions.map((id) => conditions.find((condition) => condition.id === id)?.label).filter(Boolean);
    if (matchedLabels.length) {
      matchedLabels.forEach((label) => {
        const chip = document.createElement("span");
        chip.textContent = label;
        matched.append(chip);
      });
    } else {
      const chip = document.createElement("span");
      chip.textContent = "일반 주의";
      matched.append(chip);
    }

    const warningList = node.querySelector(".warning-list");
    const warningIds = matchedConditions.length ? matchedConditions : Object.keys(item.warnings);
    warningIds.forEach((id) => {
      const li = document.createElement("li");
      const label = conditions.find((condition) => condition.id === id)?.label || "주의";
      li.textContent = `${label}: ${item.warnings[id]}`;
      warningList.append(li);
    });

    results.append(node);
  });

  resultCount.textContent = rows.length;
  highRiskCount.textContent = highCount;
  selectedCount.textContent = selected.size;
}

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  searchInput.focus();
  renderResults();
});

searchInput.addEventListener("input", () => renderResults());

resetConditions.addEventListener("click", () => {
  selected.clear();
  saveSelected();
  renderConditions();
  renderResults();
});

showAll.addEventListener("click", () => renderResults(true));

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}

renderConditions();
renderResults();
