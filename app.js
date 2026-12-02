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
        image: "assets/isa_decision/isa_result.png",
        imageCaption: "핵심 기능 — Kronos 세후 점수 기반 매수/대기 목록",
        images: [
            {
                src: "assets/isa_decision/isa_search.png",
                caption: "ETF 검색·관심 종목 담기 → 세후 평가"
            },
            {
                src: "assets/isa_decision/isa_portfolio.png",
                caption: "매수 종목 비중·정수 주·잔여 현금 포트폴리오"
            },
            {
                src: "assets/isa_decision/isa_detail.png",
                caption: "종목 상세 — 경로 예측 차트·세후 지표"
            },
            {
                src: "assets/isa_decision/isa_header.png",
                caption: "시장 지수·ISA 세후 설정"
            },
            {
                src: "assets/isa-perf-before-after.png",
                caption: "성능 개선 전후 · Bootstrap → Kronos-mini/light_mini"
            },
            {
                src: "assets/isa-perf-model-gate.png",
                caption: "모델 게이트 · FT base 기각, light_mini PASS (FP=0)"
            }
        ],
        title: "ISA Decision Helper — ETF 매수 타이밍 스크리너",
        summary:
            "국내상장 ETF를 검색·담아 Kronos 경로 예측과 ISA 세후 규칙으로 매수/대기 목록을 만드는 웹 서비스입니다. '가격이 오를까'가 아니라 '지금 담으면 세후 기준으로 살 만한가'를 점수로 정렬합니다.",
        stacks: [
            "Next.js",
            "TypeScript",
            "React",
            "FastAPI",
            "Python",
            "PyTorch",
            "Kronos",
            "FinanceDataReader",
            "Docker",
            "Vercel",
            "Railway",
            "uvicorn",
            "pytest"
        ],
        validation: {
            badge: "개선 후 · light_mini FT gate PASS (FP-first)",
            table: {
                head: ["지표", "개선 전 (Bootstrap)", "개선 후 (Kronos-mini/light_mini)"],
                rows: [
                    ["AUC vs realized", "0.29", "0.89"],
                    ["Direction Acc", "0.37", "0.70"],
                    ["Buy Precision", "0.60", "1.00"],
                    ["False Buy Rate", "0.40", "0.00"]
                ]
            },
            metrics: {
                items: [
                    { label: "AUC (개선 후)", value: 89 },
                    { label: "Direction Acc (개선 후)", value: 70 },
                    { label: "Buy Precision (개선 후)", value: 100 },
                    { label: "False Buy (개선 후)", value: 0, suffix: "%" }
                ],
                note: "※ walk-forward: KODEX 200·코스닥150 · hold 2y · lookback 120 · step 26 · n=30. Full FT base는 게이트 미통과 → light_mini만 채택."
            },
            methods: [
                "주요 제품 흐름: ETF 검색 → 관심 종목 → 세후 평가 → 매수/대기 정렬 → 포트폴리오 배분",
                "개선 전 Bootstrap은 AUC 0.29·FP 0.40으로 약했고, Kronos-mini zero-shot이 AUC 0.89·FP 0.00으로 격차",
                "FT base는 기각, tokenizer freeze light_mini만 PASS — 안전 게이트는 False Buy 우선",
                "UI(Vercel)와 추론 API(Railway) 분리, 품질(FT)과 속도(GPU 워커)는 별 트랙"
            ]
        },
        structure: [
            "web/: Next.js(TypeScript) — ISA 설정 · ETF 검색/관심종목 · 매수·대기 · 포트폴리오 (Vercel)",
            "api/: FastAPI + uvicorn — /etfs/search · /screen · /predict · /portfolio/aggregate (Railway Docker)",
            "src/: FinanceDataReader ETF 카탈로그 · ISA 세후 스코어 · CVaR·승률 메트릭",
            "scripts/ + configs/: walk-forward 평가 · light_mini FT · 임계값 스윕 (pytest)",
            "workers/kronos_modal/: GPU 원격 추론 RFC (속도 트랙, 품질 FT와 분리)"
        ],
        details: [
            "핵심 UX는 검색·관심종목·세후 매수/대기·포트폴리오 배분입니다. 시장 지수 위젯이 아니라 의사결정 화면이 제품의 중심입니다.",
            "단순 가격 예측을 ISA 세후 매수/대기 게이트로 바꾸고, Bootstrap 대비 Kronos-mini/light_mini로 AUC·Precision을 끌어올리며 FP를 0으로 맞췄습니다.",
            "Next.js UI와 FastAPI 추론을 분리해 배포하고, FT 품질과 GPU 속도를 다른 트랙으로 관리합니다."
        ],
        links: [
            { label: "Live Demo", url: "https://isa-decision-helper.vercel.app" },
            { label: "GitHub (Decision_Helper)", url: "https://github.com/rlatkdwns575/Decision_Helper" }
        ]
    },
    "lg-hair-refresher": {
        category: "AI Service · Mobile",
        logo: "assets/logo-hair.svg",
        image: "assets/purihair/home.jpg",
        imageCaption: "홈 — 디바이스 상태·날씨 기반 리프레시 추천",
        images: [
            {
                src: "assets/purihair/measure_result.jpg",
                caption: "헤어 상태 진단 — 냄새·먼지·리프레시 필요도"
            },
            {
                src: "assets/purihair/refresh_mode_select.jpg",
                caption: "리프레시 모드 선택 — 맞춤·상황별 모드"
            },
            {
                src: "assets/purihair/refresh_result.jpg",
                caption: "리프레시 결과 — 전후 먼지·냄새 개선"
            },
            {
                src: "assets/purihair/history1.jpg",
                caption: "리프레시 기록 리포트 · 루틴 등록 제안"
            },
            {
                src: "assets/purihair/device_manage1.jpg",
                caption: "디바이스 관리 — 배터리·필터·향 카트리지"
            },
            {
                src: "assets/purihair/calendar1.jpg",
                caption: "로컬 캘린더 연동 — 일정 기반 추천"
            }
        ],
        title: "LG Hair Refresher — 모발·두피 케어 앱",
        summary:
            "헤어 리프레셔 디바이스와 연동해 모발/두피 상태를 측정하고, 모발 냄새·먼지·오염도·날씨·일정 데이터를 분석해 개인화된 리프레시 모드를 추천하며, 실행 결과와 사용 기록을 관리하는 Flutter 모바일 앱입니다.",
        stacks: [
            "Flutter",
            "Dart",
            "go_router",
            "StatefulWidget",
            "Supabase",
            "Figma",
            "Python",
            "Gemini API"
        ],
        validation: {
            badge: "LG DX School Project · 우수상 (Excellence Award)",
            table: {
                head: ["분석·설계 항목", "내용"],
                rows: [
                    ["입력 데이터", "모발 냄새·먼지·오염도 + 날씨·로컬 캘린더 일정"],
                    ["추천 로직", "측정 결과·환경 기반 맞춤 리프레시 모드 추천"],
                    ["디바이스", "배터리·필터·향 카트리지 잔량·연결 상태 관리"],
                    ["설계 범위", "feature 아키텍처 · DB · 홈→측정→리프레시→기록 플로우"]
                ]
            }
        },
        structure: [
            "핵심 흐름: 측정 → 상태 분석 → 모드 추천 → 리프레시 실행 → 결과 확인 → 기록/루틴",
            "features: auth · home · measure · refresh · history · settings (data/api + ui/page)",
            "백엔드: Supabase (테이블·세션). Client 호출은 data/api 또는 core/services로 집중",
            "디자인: Figma 토큰(색상·폰트·간격·반경) → app/theme · go_router 네비게이션"
        ],
        details: [
            "LG DX School 프로젝트로 진행해 우수상을 수상했습니다.",
            "홈에서 디바이스 상태와 날씨 기반 추천을 보고, 진단·모드 선택·전후 결과·기록까지 이어집니다.",
            "로컬 캘린더 연동과 디바이스 소모품(배터리·필터·향) 관리까지 서비스 플로우에 포함했습니다."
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
            modalGallery.appendChild(el("h4", null, "주요 기능 · 성능 개선"));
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
