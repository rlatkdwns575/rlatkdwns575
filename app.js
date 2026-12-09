const projectData = {
    "jaso-supporter": {
        category: "AI Agent · Full Stack",
        logo: "assets/logo-jaso.svg?v=2",
        title: "JasoSupporter — 자소서·커리어 AI 코치",
        summary: "경험은 있는데 자소서가 없는 성과를 지어내는 문제를, 사실 카드와 로컬 모델로 막습니다.",
        overview: [
            "취업 준비생이 경험·스펙을 사실 단위 카드로 남기고, 그 카드를 마스터 자소서·포트폴리오·면접·지원 기록으로 다시 쓰는 Flutter + FastAPI 워크스페이스입니다.",
            "AI 문장은 로컬 Ollama 모델 jaso-coach가 만듭니다. 학습은 별도 저장소에서 Qwen3-1.7B를 QLoRA로 파인튜닝합니다."
        ],
        role: [
            "경험 카드에서 마스터 자소서, 포트폴리오, 면접 답변, 지원 기록으로 이어지는 흐름을 설계했습니다.",
            "Flutter에서 카드·자소서·면접 화면을 만들고, FastAPI에서 인증·커리어 데이터·채팅·SSE 스트리밍을 연결했습니다.",
            "Qwen3-1.7B를 QLoRA로 파인튜닝해 Ollama jaso-coach로 로컬에서 서빙했습니다."
        ],
        stackWhy: [
            { name: "Flutter · Riverpod", why: "경험 카드부터 면접까지 한 앱에서 상태를 맞춰야 해서" },
            { name: "FastAPI", why: "인증, 커리어 CRUD, AI 응답 스트리밍을 한 서버에 두려고" },
            { name: "Qwen3-1.7B · QLoRA", why: "자소서 코칭에 맞는 작은 모델을 직접 파인튜닝하려고" },
            { name: "Ollama", why: "외부 API 없이 사용자 사실만으로 로컬에서 추론하려고" },
            { name: "PostgreSQL", why: "서버에 커리어 데이터와 채팅을 남기려고" }
        ],
        troubleshooting: [
            {
                problem: "생성된 자소서가 사용자가 말하지 않은 수치와 역할을 만들었습니다.",
                cause: "모델이 경험 카드 밖의 문장을 자유롭게 이어서 썼습니다.",
                fix: "선택한 경험 카드만 넣고, 카드가 없을 때만 최근 카드를 쓰게 했습니다. 코칭용 QLoRA 모델로 생성 범위를 맞췄습니다.",
                result: "사실 카드 밖의 수치·성과·역할은 생성 입력에서 빠집니다."
            }
        ],
        ai: [
            "로컬 모델 jaso-coach가 마스터 자소서와 면접 답을 씁니다. 추론은 Ollama에서 돌아갑니다.",
            "jasosupporter-ml에서 Gold 데이터를 합성하고 Qwen3-1.7B를 QLoRA(SFT)로 학습한 뒤 GGUF로 올려 Ollama에 올립니다.",
            "검색으로 문서를 넓게 가져오는 대신, 사용자가 고른 경험 카드를 프롬프트에 직접 넣습니다."
        ],
        links: [
            { label: "앱 레포", url: "https://github.com/rlatkdwns575/JASOSUPPORTER" },
            { label: "모델 학습 레포", url: "https://github.com/rlatkdwns575/jasosupporter-ml" }
        ]
    },
    "isa-decision-helper": {
        category: "Full Stack · Quantitative AI",
        logo: "assets/logo-isa.svg?v=2",
        image: "assets/isa_decision/isa_result.png",
        imageCaption: "핵심 기능 — Kronos 세후 점수 기반 매수/대기 목록",
        imageFrame: "web",
        images: [
            {
                src: "assets/isa_decision/isa_search.png",
                caption: "ETF 검색·관심 종목 담기 → 세후 평가",
                kind: "screen",
                frame: "web"
            },
            {
                src: "assets/isa_decision/isa_portfolio.png",
                caption: "매수 종목 비중·정수 주·잔여 현금 포트폴리오",
                kind: "screen",
                frame: "web"
            },
            {
                src: "assets/isa_decision/isa_detail.png",
                caption: "종목 상세 — 경로 예측 차트·세후 지표",
                kind: "screen",
                frame: "web"
            },
            {
                src: "assets/isa_decision/isa_header.png",
                caption: "시장 지수·ISA 세후 설정",
                kind: "screen",
                frame: "web"
            },
            {
                src: "assets/isa-perf-before-after.png",
                caption: "성능 개선 전후 · Bootstrap → Kronos-mini/light_mini",
                kind: "chart"
            },
            {
                src: "assets/isa-perf-model-gate.png",
                caption: "모델 게이트 · FT base 기각, light_mini PASS (FP=0)",
                kind: "chart"
            }
        ],
        title: "ISA Decision Helper — ETF 매수 타이밍 스크리너",
        summary: "지금 담으면 세후 기준으로 살 만한지를 점수로 정렬합니다.",
        overview: [
            "국내상장 ETF를 검색하고 관심 종목에 담은 뒤, Kronos 경로 예측과 ISA 세후 규칙으로 매수와 대기를 나누는 웹 서비스입니다.",
            "화면은 Vercel의 Next.js, 추론은 Railway의 FastAPI로 나뉩니다. 품질 파인튜닝과 GPU 속도는 다른 트랙으로 둡니다."
        ],
        role: [
            "검색, 관심 종목, 세후 매수/대기, 포트폴리오 배분까지 제품 흐름을 만들었습니다.",
            "ISA 세후 점수와 walk-forward 평가, False Buy 우선 게이트를 설계했습니다.",
            "Full FT base는 게이트를 통과하지 못해 light_mini만 서비스 후보로 남겼습니다."
        ],
        stackWhy: [
            { name: "Next.js · TypeScript", why: "검색·매수/대기·포트폴리오를 한 화면 흐름으로 만들려고" },
            { name: "FastAPI", why: "시세, 예측, 세후 점수를 UI와 분리된 API로 두려고" },
            { name: "Kronos · PyTorch", why: "가격 부트스트랩 대신 경로 예측으로 매수 신호를 만들려고" },
            { name: "FinanceDataReader", why: "국내상장 ETF 시세와 목록을 가져오려고" },
            { name: "Vercel · Railway", why: "화면 배포와 추론 서버를 따로 운영하려고" }
        ],
        troubleshooting: [
            {
                problem: "개선 전 Bootstrap 매수 신호는 이후 실현 수익과 거의 맞지 않았습니다.",
                cause: "가격을 흔드는 방식은 ‘지금 담으면 세후에 살 만한가’를 구분하지 못했습니다.",
                fix: "Kronos-mini 경로 예측과 ISA 세후 규칙으로 매수/대기를 나누고, False Buy를 우선하는 게이트를 적용했습니다. 게이트를 통과하지 못한 full FT base 대신 light_mini를 채택했습니다.",
                result: "AUC 0.29→0.89, False Buy 0.40→0.00. Direction 0.37→0.70, Buy Precision 0.60→1.00. KODEX 200·코스닥150, hold 2년, lookback 120, step 26, n=30."
            }
        ],
        ai: [
            "Kronos가 ETF 경로를 예측하고, 그 경로를 ISA 세후 매수/대기 점수로 바꿉니다.",
            "채택 기준은 수익 극대화보다 False Buy를 먼저 줄이는 것입니다. light_mini는 FP 0.00으로 게이트를 통과했습니다.",
            "UI가 보여주는 목록은 모델 점수의 정렬 결과입니다. 시장 지수 위젯은 보조 정보입니다."
        ],
        validation: {
            title: "비교",
            badge: "개선 후 · light_mini FT gate PASS (FP-first)",
            note: "walk-forward: KODEX 200·코스닥150 · hold 2년 · lookback 120 · step 26 · n=30.",
            table: {
                head: ["지표", "개선 전 (Bootstrap)", "개선 후 (Kronos-mini/light_mini)"],
                rows: [
                    ["AUC vs realized", "0.29", "0.89"],
                    ["Direction Acc", "0.37", "0.70"],
                    ["Buy Precision", "0.60", "1.00"],
                    ["False Buy Rate", "0.40", "0.00"]
                ]
            }
        },
        links: [
            { label: "Live Demo", url: "https://isa-decision-helper.vercel.app" },
            { label: "GitHub", url: "https://github.com/rlatkdwns575/Decision_Helper" }
        ]
    },
    "lg-hair-refresher": {
        category: "AI Service · Mobile",
        logo: "assets/logo-hair.png",
        image: "assets/purihair/home.jpg",
        imageCaption: "홈 — 디바이스 상태·날씨 기반 리프레시 추천",
        imageFrame: "phone",
        images: [
            {
                src: "assets/purihair/measure_result.jpg",
                caption: "헤어 상태 진단 — 냄새·먼지·리프레시 필요도",
                kind: "screen",
                frame: "phone"
            },
            {
                src: "assets/purihair/refresh_mode_select.jpg",
                caption: "리프레시 모드 선택 — 맞춤·상황별 모드",
                kind: "screen",
                frame: "phone"
            },
            {
                src: "assets/purihair/refresh_result.jpg",
                caption: "리프레시 결과 — 전후 먼지·냄새 개선",
                kind: "screen",
                frame: "phone"
            },
            {
                src: "assets/purihair/history1.jpg",
                caption: "리프레시 기록 리포트 · 루틴 등록 제안",
                kind: "screen",
                frame: "phone"
            },
            {
                src: "assets/purihair/device_manage1.jpg",
                caption: "디바이스 관리 — 배터리·필터·향 카트리지",
                kind: "screen",
                frame: "phone"
            },
            {
                src: "assets/purihair/calendar1.jpg",
                caption: "로컬 캘린더 연동 — 일정 기반 추천",
                kind: "screen",
                frame: "phone"
            }
        ],
        title: "PuriHair — LG 퓨리헤어",
        summary: "향으로 냄새를 덮지 않고, 공기로 머리카락에 남은 냄새를 줄이는 디바이스의 앱입니다.",
        overview: [
            "LG DX School 5기 1반 5팀 정상인소유지 프로젝트로, 우수상을 받았습니다. 제품명은 LG 퓨리헤어입니다.",
            "팀 분석에서는 전처리 후 109,403건과 머리 냄새 크롤링 24,196건으로 문제를 좁혔고, 설문에서 냄새를 즉시 해결하지 못한 비율은 88.2%였습니다.",
            "제가 구현한 범위는 Flutter 앱의 홈·측정·리프레시·기록과, Gemini를 쓴 일정 분류입니다."
        ],
        role: [
            "홈, 측정, 리프레시, 기록 화면과 그 사이 이동을 Flutter로 구현했습니다.",
            "디바이스 상태(배터리·필터·향)와 날씨 기반 추천, 전후 결과, 사용 기록을 한 흐름으로 이었습니다.",
            "Gemini API로 로컬 캘린더 일정을 외출·출근·운동으로 분류해 추천에 넣었습니다."
        ],
        stackWhy: [
            { name: "Flutter", why: "홈·측정·리프레시·기록을 한 모바일 흐름으로 만들려고" },
            { name: "go_router", why: "진단, 모드 선택, 결과, 기록의 화면 이동을 고정하려고" },
            { name: "Supabase", why: "로그인 세션과 사용 기록을 앱 밖에 남기려고" },
            { name: "Gemini API", why: "일정 제목을 외출·출근·운동으로 나누려고" }
        ],
        troubleshooting: [
            {
                problem: "캘린더 일정 제목만으로는 어떤 리프레시를 권할지 알 수 없었습니다.",
                cause: "외출, 출근, 운동이 제목 문장 안에 섞여 있어 고정 규칙만으로 상황이 갈리지 않았습니다.",
                fix: "Gemini API가 일정을 외출·출근·운동으로 분류하고, 그 결과를 홈 추천과 모드 선택에 연결했습니다.",
                result: "분류된 일정이 리프레시 추천의 상황 정보가 됩니다."
            }
        ],
        ai: [
            "개인 구현은 Gemini API로 캘린더 일정을 외출·출근·운동 범주로 나누는 부분입니다.",
            "팀 문제 정의에는 전처리 109,403건, 머리 냄새 크롤링 24,196건, 즉시 해결하지 못한 비율 88.2%가 쓰였습니다."
        ],
        validation: {
            title: "설계 범위",
            badge: "LG DX School · 우수상",
            table: {
                head: ["항목", "내용"],
                rows: [
                    ["앱 흐름", "홈 → 측정 → 리프레시 → 기록"],
                    ["입력", "모발 냄새·먼지·오염도, 날씨, 로컬 캘린더"],
                    ["디바이스", "배터리·필터·향 카트리지"],
                    ["일정 분류", "Gemini · 외출 / 출근 / 운동"]
                ]
            }
        },
        links: [
            { label: "GitHub", url: "https://github.com/rlatkdwns575/LG_HAIR_REFRESHER" },
            { label: "최종 산출문서", url: "docs/purihair/5기_DX_1반5팀_최종산출문서.pdf" },
            { label: "기획 공유", url: "docs/purihair/5기_DX_1반5팀_기획공유_향으로 덮지 않고, 공기로 되찾는 머리의 산뜻함.pdf" },
            { label: "최종 발표", url: "docs/purihair/5기_1반(5팀)_최종발표_DX.pptx" },
            { label: "발표 영상", url: "docs/purihair/5기_DX_1반5팀.mp4" }
        ]
    },
    "ax-single-household": {
        category: "AX · Experience Planning",
        logo: "assets/logo-ax.svg",
        image: "assets/ax/cover.jpg",
        imageCaption: "WE:SEE — 당신의 무드, 이웃과 싱크하세요",
        imageKind: "screen",
        imageFrame: "web",
        images: [
            {
                src: "assets/ax/problem.jpg",
                caption: "1인가구의 외로움을 해소하는 감정 가전",
                kind: "screen",
                frame: "web"
            },
            {
                src: "assets/ax/concept.jpg",
                caption: "서비스 정의 — 함께 보기와 실시간 반응",
                kind: "screen",
                frame: "web"
            }
        ],
        title: "WE:SEE — 외로운 1인가구를 위한 감성 연결",
        summary: "1인가구의 외로움을, 같은 콘텐츠를 함께 보며 무드를 맞추는 경험으로 바꿉니다.",
        overview: [
            "LG DX School 1반 4팀 기획입니다. 표지의 제품명은 WE:SEE이고, 문장은 ‘당신의 무드, 이웃과 싱크하세요’입니다.",
            "장표는 외로움 문제 정의, 커뮤니티·영상 텍스트 수집과 전처리, Actor 도출, 함께 보기 경험 컨셉으로 이어집니다."
        ],
        role: [
            "1반 4팀 기획 구성원으로 참여했습니다. 표지에 김상준이 팀원으로 있습니다.",
            "팀 장표는 외로움 표현을 Actor로 나누고, 그 결과를 함께 보기·실시간 반응·관계 형성 경험으로 연결합니다."
        ],
        stackWhy: [
            { name: "텍스트 전처리", why: "커뮤니티 글과 영상 텍스트에서 잡음과 짧은 문장을 걷어내려고" },
            { name: "문장 임베딩", why: "단어 빈도만으로 안 갈라지는 감정 문장을 묶으려고" },
            { name: "군집", why: "비슷한 상황의 사람을 Actor와 기회 영역으로 나누려고" },
            { name: "경험 장표", why: "분석 결과를 WE:SEE의 함께 보기 컨셉으로 넘기려고" }
        ],
        troubleshooting: [
            {
                problem: "커뮤니티에 흩어진 외로움 표현은 그대로 두면 제품 경험이 되지 않았습니다.",
                cause: "짧은 글과 잡음이 섞여 누구의 어떤 순간인지 갈라지지 않았습니다.",
                fix: "텍스트를 전처리한 뒤 임베딩 후보를 비교하고, 군집으로 Actor와 기회 영역을 나눴습니다.",
                result: "함께 보기와 무드 싱크를 핵심으로 하는 WE:SEE 컨셉으로 모았습니다."
            }
        ],
        ai: [
            "장표는 키워드 빈도와 문장 임베딩을 비교한 뒤, 군집으로 1인가구의 감정 언어를 Actor로 묶습니다.",
            "그 Actor가 함께 보기, 실시간 반응, 새로운 관계 형성 경험의 근거가 됩니다."
        ],
        links: [
            { label: "기획 장표", url: "docs/ax-single-household/1반_4팀_외로운 1인가구를 위한 감성 연결 경험.pdf" }
        ]
    }
};

const DEFAULT_TITLE = document.title;
const navLinks = document.querySelectorAll(".nav-links a, .hero-actions a[href^='#']");
const projectCards = document.querySelectorAll(".project-card");
const homeView = document.querySelector("#home-view");
const projectView = document.querySelector("#project-view");
const projectCategory = document.querySelector("#project-category");
const projectTitle = document.querySelector("#project-title");
const projectSummary = document.querySelector("#project-summary");
const projectLogo = document.querySelector("#project-logo");
const projectScreens = document.querySelector("#project-screens");
const projectCharts = document.querySelector("#project-charts");
const projectValidation = document.querySelector("#project-validation");
const projectOverview = document.querySelector("#project-overview");
const projectRole = document.querySelector("#project-role");
const projectStacks = document.querySelector("#project-stacks");
const projectTroubleshooting = document.querySelector("#project-troubleshooting");
const projectAi = document.querySelector("#project-ai");
const projectLinks = document.querySelector("#project-links");
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxClose = document.querySelector("#lightbox-close");
const currentYear = document.querySelector("#current-year");
let lightboxReturnFocus = null;

navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        if (!targetId || !targetId.startsWith("#") || targetId.startsWith("#/")) return;
        event.preventDefault();
        if (location.hash === targetId) {
            showHome(targetId);
        } else {
            location.hash = targetId;
        }
    });
});

function fillList(container, items) {
    const list = el("ul", "project-list");
    items.forEach((item) => list.appendChild(el("li", null, item)));
    container.appendChild(list);
}

function fillLinks(container, links) {
    container.innerHTML = "";
    (links || []).forEach((link, index) => {
        const anchor = document.createElement("a");
        anchor.href = link.url;
        if (/^https?:/i.test(link.url)) {
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";
        }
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

function setSection(container, title, fill) {
    container.innerHTML = "";
    if (!fill) {
        container.classList.add("hidden");
        return;
    }
    container.classList.remove("hidden");
    container.appendChild(el("h2", null, title));
    fill(container);
}

function renderStory(project) {
    setSection(projectOverview, "개요", project.overview && project.overview.length ? (container) => {
        project.overview.forEach((paragraph) => container.appendChild(el("p", "case-copy", paragraph)));
    } : null);

    setSection(projectRole, "내 역할", project.role && project.role.length ? (container) => {
        fillList(container, project.role);
    } : null);

    setSection(projectStacks, "기술 스택", project.stackWhy && project.stackWhy.length ? (container) => {
        const list = el("div", "stack-why");
        project.stackWhy.forEach((item) => {
            const row = el("div", "stack-why-row");
            row.appendChild(el("strong", null, item.name));
            row.appendChild(el("p", null, item.why));
            list.appendChild(row);
        });
        container.appendChild(list);
    } : null);

    setSection(projectTroubleshooting, "트러블슈팅", project.troubleshooting && project.troubleshooting.length ? (container) => {
        project.troubleshooting.forEach((item) => {
            const grid = el("div", "case-grid");
            [
                ["문제", item.problem],
                ["원인", item.cause],
                ["해결", item.fix],
                ["결과", item.result]
            ].forEach(([label, text]) => {
                const cell = el("div", "case-cell");
                cell.appendChild(el("span", null, label));
                cell.appendChild(el("p", null, text));
                grid.appendChild(cell);
            });
            container.appendChild(grid);
        });
    } : null);

    setSection(projectAi, "AI를 쓴 곳", project.ai && project.ai.length ? (container) => {
        fillList(container, project.ai);
    } : null);
}

function renderValidation(container, validation) {
    container.innerHTML = "";
    const hasTable = validation && validation.table && validation.table.rows;
    if (!hasTable) {
        container.classList.add("hidden");
        return;
    }
    container.classList.remove("hidden");
    container.appendChild(el("h2", null, validation.title || "비교"));

    if (validation.badge) {
        container.appendChild(el("span", "result-badge", validation.badge));
    }

    const compare = validation.table.head && validation.table.head.length >= 3;
    if (compare) {
        const stats = el("div", "stat-row");
        validation.table.rows.forEach((cells) => {
            const card = el("div", "stat-card");
            card.appendChild(el("p", "stat-label", cells[0]));
            const nums = el("p", "stat-nums");
            nums.appendChild(el("span", "stat-before", cells[1]));
            nums.appendChild(el("span", "stat-arrow", "→"));
            nums.appendChild(el("span", "stat-after", cells[cells.length - 1]));
            card.appendChild(nums);
            stats.appendChild(card);
        });
        container.appendChild(stats);
    }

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
        cells.forEach((c, index) => {
            const td = el("td", null, c);
            if (compare && index === cells.length - 1) td.classList.add("is-after");
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    const scroll = el("div", "table-scroll");
    scroll.appendChild(table);
    container.appendChild(scroll);

    if (validation.note) {
        container.appendChild(el("p", "metric-note", validation.note));
    }
}

function collectMedia(project) {
    const items = [];
    if (project.image) {
        items.push({
            src: project.image,
            caption: project.imageCaption || "",
            kind: project.imageKind || "screen",
            frame: project.imageFrame || "web"
        });
    }
    (Array.isArray(project.images) ? project.images : []).forEach((item) => {
        if (!item || !item.src || item.src === project.image) return;
        items.push({
            src: item.src,
            caption: item.caption || "",
            kind: item.kind || "screen",
            frame: item.frame || project.imageFrame || "web"
        });
    });
    return items;
}

function mediaFigure(item, project) {
    const figure = el("figure", "media-figure");
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.caption || project.title;
    img.loading = "lazy";
    figure.appendChild(img);
    if (item.caption) {
        figure.appendChild(el("figcaption", "media-caption", item.caption));
    }
    return figure;
}

function renderMedia(project) {
    const items = collectMedia(project);
    const screens = items.filter((item) => item.kind !== "chart");
    const charts = items.filter((item) => item.kind === "chart");

    projectScreens.innerHTML = "";
    if (!screens.length) {
        projectScreens.classList.add("hidden");
    } else {
        projectScreens.classList.remove("hidden");
        projectScreens.appendChild(el("h2", null, "화면"));
        const web = screens.filter((item) => item.frame !== "phone");
        const phone = screens.filter((item) => item.frame === "phone");
        if (web.length) {
            const grid = el("div", "screen-web");
            web.forEach((item) => grid.appendChild(mediaFigure(item, project)));
            projectScreens.appendChild(grid);
        }
        if (phone.length) {
            const grid = el("div", "screen-phone");
            phone.forEach((item) => grid.appendChild(mediaFigure(item, project)));
            projectScreens.appendChild(grid);
        }
    }

    projectCharts.innerHTML = "";
    if (!charts.length) {
        projectCharts.classList.add("hidden");
    } else {
        projectCharts.classList.remove("hidden");
        projectCharts.appendChild(el("h2", null, "성능 그래프"));
        projectCharts.appendChild(el("p", "chart-hint", "그래프를 누르면 크게 볼 수 있습니다."));
        const list = el("div", "chart-list");
        charts.forEach((item) => {
            const figure = mediaFigure(item, project);
            figure.classList.add("chart-figure");
            figure.tabIndex = 0;
            figure.setAttribute("role", "button");
            figure.setAttribute("aria-label", (item.caption || "성능 그래프") + " 확대");
            const open = () => openLightbox(item, figure);
            figure.addEventListener("click", open);
            figure.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    open();
                }
            });
            list.appendChild(figure);
        });
        projectCharts.appendChild(list);
    }
}

function renderProject(project) {
    if (project.logo) {
        projectLogo.src = project.logo;
        projectLogo.alt = project.title;
        projectLogo.style.display = "";
    } else {
        projectLogo.removeAttribute("src");
        projectLogo.alt = "";
        projectLogo.style.display = "none";
    }

    projectCategory.textContent = project.category;
    projectTitle.textContent = project.title;
    projectSummary.textContent = project.summary;
    document.title = project.title + " · " + DEFAULT_TITLE;

    fillLinks(projectLinks, project.links);
    renderStory(project);
    renderMedia(project);
    renderValidation(projectValidation, project.validation);
}

function showHome(hash) {
    closeLightbox();
    projectView.classList.add("hidden");
    projectView.setAttribute("aria-hidden", "true");
    homeView.classList.remove("hidden");
    homeView.removeAttribute("aria-hidden");
    document.title = DEFAULT_TITLE;

    if (hash && hash.startsWith("#") && hash.length > 1 && !hash.startsWith("#/")) {
        const target = document.querySelector(hash);
        if (target) {
            requestAnimationFrame(() => {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            });
            return;
        }
    }
    window.scrollTo(0, 0);
}

function showProject(projectKey) {
    const project = projectData[projectKey];
    if (!project) {
        if (location.hash !== "#projects") location.hash = "#projects";
        else showHome("#projects");
        return;
    }

    closeLightbox();
    renderProject(project);
    homeView.classList.add("hidden");
    homeView.setAttribute("aria-hidden", "true");
    projectView.classList.remove("hidden");
    projectView.setAttribute("aria-hidden", "false");
    window.scrollTo(0, 0);
}

function projectIdFromHash(hash) {
    const match = (hash || "").match(/^#\/project\/([a-z0-9-]+)$/);
    return match ? match[1] : null;
}

function syncRoute() {
    const id = projectIdFromHash(location.hash);
    if (id) {
        showProject(id);
        return;
    }
    showHome(location.hash);
}

function openLightbox(item, trigger) {
    lightboxReturnFocus = trigger || document.activeElement;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || "";
    lightboxCaption.textContent = item.caption || "";
    lightbox.classList.remove("hidden");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    lightboxClose.focus();
}

function closeLightbox() {
    if (!lightbox) return;
    const wasOpen = !lightbox.classList.contains("hidden");
    lightbox.classList.add("hidden");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    lightboxImg.removeAttribute("src");
    lightboxCaption.textContent = "";
    if (wasOpen && lightboxReturnFocus && typeof lightboxReturnFocus.focus === "function") {
        lightboxReturnFocus.focus();
    }
    lightboxReturnFocus = null;
}

function openProject(projectKey) {
    const nextHash = "#/project/" + projectKey;
    if (location.hash === nextHash) {
        showProject(projectKey);
    } else {
        location.hash = nextHash;
    }
}

projectCards.forEach((card) => {
    card.addEventListener("click", () => {
        openProject(card.dataset.project);
    });

    card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openProject(card.dataset.project);
        }
    });
});

lightbox.addEventListener("click", (event) => {
    if (event.target.dataset.closeLightbox === "true") closeLightbox();
});

lightboxClose.addEventListener("click", closeLightbox);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.classList.contains("hidden")) {
        closeLightbox();
    }
});

window.addEventListener("hashchange", syncRoute);

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

syncRoute();
