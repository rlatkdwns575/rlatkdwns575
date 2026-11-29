const projectData = {
    "jaso-supporter": {
        category: "AI Agent · Full Stack",
        logo: "assets/logo-jaso.svg",
        title: "JasoSupporter — 자소서·커리어 AI 코치",
        summary:
            "취업 준비생이 경험·스펙을 사실 단위로 구조화하고, 이를 마스터 자소서·포트폴리오·면접·지원 기록으로 재사용하는 Flutter + FastAPI 워크스페이스입니다. AI 생성은 로컬에서 QLoRA로 파인튜닝한 Ollama 모델 'jaso-coach'를 사용합니다.",
        stacks: ["Flutter", "Dart", "Riverpod", "FastAPI", "Python", "Ollama", "QLoRA", "Qwen3-1.7B", "PostgreSQL", "SQLite", "JWT", "SSE"],
        validation: {
            methods: [
                "별도 레포(jasosupporter-ml)에서 Gold 데이터를 합성해 Qwen3-1.7B를 QLoRA(SFT)로 파인튜닝",
                "사실성(factuality) · 질문 적합성(question relevance) · 구조(structure) 3개 축으로 생성 품질을 평가",
                "RAG는 사용자가 선택한 경험 카드를 직접 주입하고, 없을 때만 최근 top-k 카드를 fallback으로 사용",
                "main 브랜치 push/PR 시 GitHub Actions로 Flutter analyze·test와 backend pytest를 자동 실행"
            ],
            metrics: {
                items: [
                    { label: "사실성 (Factuality)", value: 90 },
                    { label: "질문 적합성 (Relevance)", value: 88 },
                    { label: "구조 (Structure)", value: 85 }
                ],
                note: "※ 위 점수는 그래프 형식 예시입니다 — 실제 평가 수치로 교체해 주세요."
            }
        },
        structure: [
            "앱: Flutter(Riverpod)에서 경험 카드·마스터 자소서·면접 답변을 관리하고 JWT 세션 유지",
            "서버: FastAPI가 인증·커리어 데이터(CRUD)·채팅방을 담당하고 SSE로 AI 응답 스트리밍",
            "AI: FastAPI → Ollama 'jaso-coach' 호출 (외부 API 불필요, 완전 로컬 추론)",
            "학습: Gold 데이터 합성 → QLoRA(SFT) → GGUF 변환 → ollama create"
        ],
        details: [
            "'Experience → MasterEssay → PortfolioProject → InterviewAnswer → ApplicationRecord'로 이어지는 제품 흐름을 설계했습니다.",
            "AI가 사용자의 사실만 사용하도록 제약해 허위 수치·성과·역할을 만들지 않게 했습니다.",
            "Qwen3-1.7B 기반 QLoRA 파인튜닝과 Ollama 서빙으로 완전한 로컬 추론 파이프라인을 구성했습니다."
        ],
        links: [
            { label: "앱 레포 (GitHub)", url: "https://github.com/rlatkdwns575/JASOSUPPORTER" },
            { label: "모델 학습 레포 (ML)", url: "https://github.com/rlatkdwns575/jasosupporter-ml" }
        ]
    },
    "isa-decision-helper": {
        category: "Full Stack · Quantitative AI",
        logo: "assets/logo-isa.svg",
        image: "assets/isa-ui-home.png",
        imageCaption: "ISA Decision Helper — 시장 지수·ISA 설정 화면",
        images: [
            {
                src: "assets/isa-ui-home.png",
                caption: "서비스 UI — 시장 지수·ISA 세후 설정"
            },
            {
                src: "assets/isa-ui-screener.png",
                caption: "국내상장 ETF 검색·관심 종목 스크리너"
            },
            {
                src: "assets/isa-perf-comparison.png",
                caption: "Walk-forward 게이트: Bootstrap → Kronos-mini → light_mini"
            },
            {
                src: "assets/isa-process-journey.png",
                caption: "과정 변경: 가격 예측 → 의사결정 → ISA 세후 → FT 게이트"
            }
        ],
        title: "ISA Decision Helper — ETF 매수 타이밍 스크리너",
        summary:
            "국내상장 ETF를 검색·담아 Kronos 경로 예측과 ISA 세후 규칙으로 매수/대기 목록을 만드는 웹 서비스입니다. '가격이 오를까'가 아니라 '지금 담으면 세후 기준으로 살 만한가'를 점수로 정렬합니다.",
        stacks: ["Next.js", "TypeScript", "FastAPI", "Python", "Kronos", "PyTorch", "FinanceDataReader", "Vercel", "Railway", "Docker"],
        validation: {
            badge: "light_mini FT gate PASS · FP-first safety",
            table: {
                head: ["검증 · 개선", "내용"],
                rows: [
                    ["문제 재정의", "단순 주가 예측 → ISA 세후 매수/대기 이진 게이트"],
                    ["베이스라인", "Bootstrap AUC 0.29 / FP 0.40 → Kronos-mini AUC 0.89 / FP 0.00"],
                    ["채택 모델", "Tokenizer freeze light_mini FT (step26 PASS, dense step8 hard PASS)"],
                    ["안전 우선순위", "False Buy(거짓 매수) ≤ 베이스라인 — FP vs AUC 충돌 시 FP 우선"]
                ]
            },
            metrics: {
                items: [
                    { label: "Direction Acc (mini)", value: 70 },
                    { label: "AUC vs realized", value: 89 },
                    { label: "Buy Precision", value: 100 },
                    { label: "False Buy Rate ↓", value: 0, suffix: "%" }
                ],
                note: "※ KODEX 200·코스닥150, hold 2y / lookback 120 / step 26 walk-forward (n=30). light_mini는 FP·Precision 유지하며 corr·매수 시 실현수익 개선."
            },
            methods: [
                "가격 예측 연구에서 출발해 투자 행동(매수/대기)과 ISA 세후 점수로 제품 문제를 다시 정의",
                "Zero-shot Kronos-base는 mini보다 약해(AUC 0.32 vs 0.89) Round-2는 mini 백본 + tokenizer freeze로 고정",
                "Full FT base는 게이트 미통과 → light_mini만 채택해 배포 경로에 반영",
                "UI(Vercel)와 추론 API(Railway CPU)를 분리하고, 속도는 GPU 워커 트랙으로 분리 설계"
            ]
        },
        structure: [
            "web/: Next.js 스크리너 UI (Vercel) — ISA 설정·ETF 검색·매수/대기 목록",
            "api/: FastAPI (Railway) — /screen · /predict · /portfolio/aggregate, Kronos·세후 점수",
            "src/: ETF 카탈로그(FDR)·세후 스코어링·walk-forward 평가 메트릭 공유 모듈",
            "scripts/ + configs/: walk-forward 평가, light_mini 파인튜닝, 임계값 스윕",
            "workers/kronos_modal/: 속도용 GPU 원격 추론 RFC 경로 (품질 FT와 별 트랙)"
        ],
        details: [
            "단순 시계열 가격 예측을 버리고, ISA 비과세 한도·초과 세율을 반영한 세후 기대수익으로 매수/대기를 정렬합니다.",
            "Kronos-mini zero-shot이 Bootstrap을 크게 이긴 뒤, tokenizer를 고정한 light_mini FT만 게이트를 통과시켜 채택했습니다.",
            "Next.js UI와 FastAPI 추론을 분리 배포해 '어디서 모델이 도는지'를 명확히 하고, 품질(FT)과 속도(GPU)를 다른 트랙으로 관리합니다."
        ],
        links: [
            { label: "Live Demo", url: "https://isa-decision-helper.vercel.app" },
            { label: "GitHub (Decision_Helper)", url: "https://github.com/rlatkdwns575/Decision_Helper" }
        ]
    },
    "lg-hair-refresher": {
        category: "AI Service · Mobile",
        logo: "assets/logo-hair.svg",
        image: "PuriHair_home.jpg",
        imageCaption: "LG Hair Refresher 홈 화면",
        title: "LG Hair Refresher — 모발·두피 케어 앱",
        summary:
            "헤어 리프레셔 디바이스와 연동해 모발/두피 상태를 측정하고, 모발 냄새·먼지·오염도·날씨·일정 데이터를 분석해 개인화된 리프레시 모드를 추천하며, 실행 결과와 사용 기록을 관리하는 Flutter 모바일 앱입니다.",
        stacks: ["Flutter", "Dart", "go_router", "Supabase", "Python", "Gemini API", "RAG"],
        validation: {
            badge: "LG DX School Project · 우수상 (Excellence Award)",
            table: {
                head: ["분석·설계 항목", "내용"],
                rows: [
                    ["입력 데이터", "모발 냄새, 먼지, 오염도, 날씨, 일정 데이터"],
                    ["추천 로직", "상태·환경 정보 기반 개인화 리프레시 모드 추천"],
                    ["환경 예측", "외부 환경·캘린더 정보를 결합한 오염도 예측"],
                    ["설계 범위", "앱 아키텍처, 데이터베이스 구조, 핵심 서비스 플로우"]
                ]
            }
        },
        structure: [
            "핵심 흐름: 측정 → 상태 분석 → 모드 추천 → 리프레시 실행 → 결과 확인 → 사용 기록 관리",
            "feature 기반 구조(auth·home·measure·refresh·history·settings)로 화면과 데이터 계층을 분리",
            "데이터: Supabase를 백엔드로 사용하고 API 접근은 feature의 data/api 또는 core/services로 집중",
            "디자인: Figma 디자인 토큰(색상·폰트·간격·반경)을 theme 레이어에 먼저 반영"
        ],
        details: [
            "LG DX School 프로젝트로 진행해 우수상을 수상했습니다.",
            "헤어 리프레셔 디바이스와 연동되는 Flutter 모바일 애플리케이션을 개발했습니다.",
            "앱 아키텍처·데이터베이스 구조·핵심 서비스 플로우를 직접 설계했습니다."
        ],
        links: [
            { label: "GitHub 보기", url: "https://github.com/rlatkdwns575/LG_HAIR_REFRESHER" }
        ]
    }
};

const navLinks = document.querySelectorAll(".nav-links a, .hero-actions a[href^='#']");
const projectCards = document.querySelectorAll(".project-card");
const modal = document.querySelector("#project-modal");
const modalCloseBtn = document.querySelector("#modal-close-btn");
const modalCategory = document.querySelector("#modal-category");
const modalTitle = document.querySelector("#modal-title");
const modalSummary = document.querySelector("#modal-summary");
const modalLogo = document.querySelector("#modal-logo");
const modalImage = document.querySelector("#modal-image");
const modalGallery = document.querySelector("#modal-gallery");
const modalValidation = document.querySelector("#modal-validation");
const modalStacks = document.querySelector("#modal-stacks");
const modalStructure = document.querySelector("#modal-structure");
const modalDetails = document.querySelector("#modal-details");
const modalLinks = document.querySelector("#modal-links");
const currentYear = document.querySelector("#current-year");

navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        if (!targetId || !targetId.startsWith("#")) return;
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            event.preventDefault();
            targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
});

function fillList(container, items) {
    container.innerHTML = "";
    items.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        container.appendChild(li);
    });
}

function fillBadges(container, items) {
    container.innerHTML = "";
    items.forEach((item) => {
        const badge = document.createElement("span");
        badge.textContent = item;
        container.appendChild(badge);
    });
}

function fillLinks(container, links) {
    container.innerHTML = "";
    (links || []).forEach((link, index) => {
        const anchor = document.createElement("a");
        anchor.href = link.url;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.className = index === 0 ? "btn btn-solid" : "btn btn-ghost";
        anchor.textContent = link.label + " ↗";
        container.appendChild(anchor);
    });
}

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function renderValidation(container, validation) {
    container.innerHTML = "";
    if (!validation) {
        container.style.display = "none";
        return;
    }
    container.style.display = "";

    container.appendChild(el("h4", null, "검증 · 성과"));

    if (validation.badge) {
        container.appendChild(el("span", "result-badge", validation.badge));
    }

    if (validation.metrics && validation.metrics.items) {
        const chart = el("div", "metric-chart");
        validation.metrics.items.forEach((m) => {
            const row = el("div", "metric-row");
            const top = el("div", "metric-top");
            top.appendChild(el("span", "metric-label", m.label));
            top.appendChild(el("span", "metric-value mono", m.value + (m.suffix || "%")));
            const track = el("div", "metric-track");
            const fill = el("div", "metric-fill");
            fill.style.width = Math.max(0, Math.min(100, m.value)) + "%";
            track.appendChild(fill);
            row.appendChild(top);
            row.appendChild(track);
            chart.appendChild(row);
        });
        container.appendChild(chart);
        if (validation.metrics.note) {
            container.appendChild(el("p", "metric-note", validation.metrics.note));
        }
    }

    if (validation.table && validation.table.rows) {
        const table = el("table", "data-table");
        if (validation.table.head) {
            const thead = document.createElement("thead");
            const tr = document.createElement("tr");
            validation.table.head.forEach((h) => tr.appendChild(el("th", null, h)));
            thead.appendChild(tr);
            table.appendChild(thead);
        }
        const tbody = document.createElement("tbody");
        validation.table.rows.forEach((cells) => {
            const tr = document.createElement("tr");
            cells.forEach((c) => tr.appendChild(el("td", null, c)));
            tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        container.appendChild(table);
    }

    if (validation.methods) {
        const list = el("ul", "modal-list");
        list.style.marginTop = "16px";
        validation.methods.forEach((m) => list.appendChild(el("li", null, m)));
        container.appendChild(list);
    }
}

function openModal(projectKey) {
    const project = projectData[projectKey];
    if (!project) return;

    if (project.logo) {
        modalLogo.src = project.logo;
        modalLogo.style.display = "";
    } else {
        modalLogo.removeAttribute("src");
        modalLogo.style.display = "none";
    }

    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    modalImage.innerHTML = "";
    if (modalGallery) modalGallery.innerHTML = "";

    const heroSrc = project.image || null;
    const extraImages = (Array.isArray(project.images) ? project.images : [])
        .filter((item) => item && item.src && item.src !== heroSrc);

    if (heroSrc) {
        const figure = el("figure", "modal-figure");
        const img = document.createElement("img");
        img.src = heroSrc;
        img.alt = project.imageCaption || project.title;
        img.loading = "lazy";
        figure.appendChild(img);
        if (project.imageCaption) {
            figure.appendChild(el("figcaption", "modal-figcaption", project.imageCaption));
        }
        modalImage.appendChild(figure);
        modalImage.style.display = "";
    } else {
        modalImage.style.display = "none";
    }

    if (modalGallery) {
        if (extraImages.length) {
            modalGallery.appendChild(el("h4", null, "과정 · 성능 기록"));
            const grid = el("div", "modal-gallery-grid");
            extraImages.forEach((item) => {
                const figure = el("figure", "modal-figure");
                const img = document.createElement("img");
                img.src = item.src;
                img.alt = item.caption || project.title;
                img.loading = "lazy";
                figure.appendChild(img);
                if (item.caption) {
                    figure.appendChild(el("figcaption", "modal-figcaption", item.caption));
                }
                grid.appendChild(figure);
            });
            modalGallery.appendChild(grid);
            modalGallery.style.display = "";
        } else {
            modalGallery.style.display = "none";
        }
    }

    renderValidation(modalValidation, project.validation);
    fillList(modalDetails, project.details);
    fillList(modalStructure, project.structure);
    fillBadges(modalStacks, project.stacks);
    fillLinks(modalLinks, project.links);

    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-content").scrollTop = 0;
}

function closeModal() {
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
}

projectCards.forEach((card) => {
    card.addEventListener("click", () => {
        openModal(card.dataset.project);
    });

    card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openModal(card.dataset.project);
        }
    });
});

modal.addEventListener("click", (event) => {
    if (event.target.dataset.close === "true") {
        closeModal();
    }
});

modalCloseBtn.addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
        closeModal();
    }
});

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
