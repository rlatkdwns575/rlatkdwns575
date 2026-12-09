const projectData = {
    "jaso-supporter": {
        category: "AI Agent · Full Stack",
        logo: "assets/logo/logo-jaso.png?v=6",
        title: "JasoSupporter — 자소서·커리어 AI 코치",
        summary: "경험을 사실 카드로 남기고, 그 카드에 적힌 내용만으로 자소서와 면접 답을 쓰는 로컬 AI 코치입니다.",
        highlights: ["로컬 모델 jaso-coach", "Qwen3-1.7B · QLoRA"],
        overview: [
            "경험과 스펙을 카드로 저장하면, 그 카드가 마스터 자소서, 포트폴리오, 면접 답, 지원 기록으로 이어집니다.",
            "문장은 로컬 모델 jaso-coach가 씁니다. Qwen3-1.7B를 QLoRA로 학습했고, 학습 코드는 jasosupporter-ml에 있습니다."
        ],
        role: [
            "경험 카드에서 지원 기록까지 이어지는 제품 흐름을 설계했습니다.",
            "Flutter 화면과 FastAPI의 로그인, 데이터, 채팅, 응답 스트리밍을 연결했습니다.",
            "모델 학습부터 Ollama에 올리는 과정까지 로컬에서 추론이 돌게 붙였습니다."
        ],
        stackWhy: [
            { name: "Flutter · Riverpod", why: "카드, 자소서, 면접 화면의 상태를 한 앱에서 다룹니다." },
            { name: "FastAPI", why: "로그인, 커리어 데이터, AI 스트리밍을 서버 한곳에서 처리합니다." },
            { name: "Qwen3-1.7B · QLoRA", why: "자소서 코칭에 맞게 작은 모델을 직접 학습합니다." },
            { name: "Ollama", why: "사용자 문장을 외부 API 없이 기기 안에서 생성합니다." },
            { name: "PostgreSQL", why: "커리어 데이터와 채팅 기록을 서버에 남깁니다." }
        ],
        troubleshooting: [
            {
                problem: "자소서가 사용자가 말하지 않은 성과와 역할을 만들어 냈습니다.",
                cause: "모델이 경험 카드 밖의 문장까지 이어서 썼습니다.",
                fix: "선택한 경험 카드만 프롬프트에 넣었습니다. 카드가 없으면 최근 카드만 사용합니다.",
                result: "생성에 들어가는 근거는 사용자가 직접 남긴 사실입니다."
            }
        ],
        ai: [
            "jaso-coach가 마스터 자소서와 면접 답을 작성합니다.",
            "Gold 데이터를 합성해 Qwen3-1.7B를 QLoRA로 학습하고, GGUF로 바꿔 Ollama에 올립니다.",
            "근거는 검색으로 넓게 가져온 문서가 아니라, 사용자가 고른 경험 카드입니다."
        ],
        links: [
            { label: "앱 레포", url: "https://github.com/rlatkdwns575/JASOSUPPORTER" },
            { label: "모델 학습 레포", url: "https://github.com/rlatkdwns575/jasosupporter-ml" }
        ]
    },
    "isa-decision-helper": {
        category: "Full Stack · Quantitative AI",
        logo: "assets/logo/logo-isa.png?v=6",
        image: "assets/isa_decision/isa_header.png",
        imageCaption: "시장 지수와 ISA 설정",
        imageNote: "코스피 같은 시장 지수와 함께, ISA 계좌·가입 유형·보유 기간·납입금을 정하는 화면입니다.",
        imageFrame: "board",
        images: [
            {
                src: "assets/isa_decision/isa_search.png",
                caption: "ETF 검색과 관심 종목",
                note: "테마와 종목명으로 ETF를 찾고 관심 종목에 담습니다. 담은 목록은 세후 평가로 넘어갑니다.",
                kind: "screen",
                frame: "board"
            },
            {
                src: "assets/isa_decision/isa_result.png",
                caption: "세후 매수·대기 목록",
                note: "관심 종목을 Kronos 세후 점수로 정렬합니다. 매수와 대기를 나누고, 기대 세후·연환산·CVaR·승률을 한 줄에 보여 줍니다.",
                kind: "screen",
                frame: "board"
            },
            {
                src: "assets/isa_decision/isa_detail.png",
                caption: "종목 상세",
                note: "종목 하나의 가격 경로와 세후 지표를 봅니다. 참고가는 모델이 쓰는 최근 종가입니다.",
                kind: "screen",
                frame: "board"
            },
            {
                src: "assets/isa_decision/isa_portfolio.png",
                caption: "포트폴리오 배분",
                note: "매수로 고른 종목의 비중, 정수 주, 남은 현금을 납입금 기준으로 나눕니다.",
                kind: "screen",
                frame: "board"
            },
            {
                src: "assets/isa_decision/perf-before-after.png",
                caption: "성능 개선 전후",
                note: "같은 walk-forward에서 Bootstrap과 Kronos-mini/light_mini의 AUC, 방향 적중, 매수 정밀도, 잘못된 매수를 비교합니다.",
                kind: "chart",
                frame: "chart"
            },
            {
                src: "assets/isa_decision/perf-model-gate.png",
                caption: "모델 게이트",
                note: "후보의 AUC와 잘못된 매수를 나란히 봅니다. 전체 파인튜닝은 기각되고, 잘못된 매수가 0인 light_mini가 남습니다.",
                kind: "chart",
                frame: "chart"
            }
        ],
        title: "ISA Decision Helper — ETF 매수 타이밍 스크리너",
        summary: "국내 ETF를 세후 점수로 정렬해, 지금 담을 종목과 기다릴 종목을 나눕니다.",
        highlights: ["AUC 0.29 → 0.89", "False Buy 0.40 → 0.00"],
        overview: [
            "ETF를 검색해 관심 종목에 담고, Kronos 경로 예측과 ISA 세금 규칙으로 매수와 대기를 가릅니다.",
            "화면은 Vercel의 Next.js, 예측은 Railway의 FastAPI입니다. 모델 품질과 추론 속도는 따로 관리합니다."
        ],
        role: [
            "검색, 관심 종목, 매수·대기 목록, 포트폴리오 배분 화면을 만들었습니다.",
            "세후 점수와 walk-forward 평가를 붙이고, 잘못 사는 신호를 먼저 줄이는 기준으로 모델을 골랐습니다.",
            "오탐이 남은 전체 파인튜닝 대신, 토크나이저를 고정한 light_mini를 서비스 모델로 사용합니다."
        ],
        stackWhy: [
            { name: "Next.js · TypeScript", why: "검색, 매수·대기, 포트폴리오를 한 화면 흐름으로 만듭니다." },
            { name: "FastAPI", why: "시세, 예측, 세후 점수를 화면과 분리된 API로 제공합니다." },
            { name: "Kronos-mini · light_mini FT", why: "전체 파인튜닝은 기각하고, 토크나이저를 고정한 light_mini만 서비스 모델로 씁니다." },
            { name: "FinanceDataReader", why: "국내상장 ETF 목록과 시세를 가져옵니다." },
            { name: "Vercel · Railway", why: "화면과 추론 서버를 따로 배포합니다." }
        ],
        troubleshooting: [
            {
                problem: "Bootstrap 매수 신호는 이후 수익과 거의 맞지 않았습니다. AUC 0.29, 잘못된 매수 비율 0.40.",
                cause: "가격을 흔드는 방식은 세후 기준으로 살 만한 종목을 가리지 못했습니다.",
                fix: "Kronos-mini 경로와 ISA 세후 규칙으로 매수·대기를 나누고, 토크나이저를 고정한 light_mini만 남겼습니다.",
                result: "AUC 0.89, 방향 적중 0.70, 매수 정밀도 1.00, 잘못된 매수 0.00."
            }
        ],
        ai: [
            "Kronos-mini가 가격 경로를 예측하고, 그 결과를 ISA 세후 매수 점수로 바꿉니다.",
            "전체 파인튜닝은 기각했습니다. 토크나이저를 고정한 light_mini만 남겼고, 잘못된 매수는 0입니다.",
            "화면에 나오는 순서는 이 점수의 정렬입니다."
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
        logo: "assets/logo/logo-hair.png?v=5",
        image: "assets/purihair/home.jpg",
        imageCaption: "홈",
        imageNote: "연결된 기기의 배터리와 필터를 보고, 오늘 날씨에 맞는 리프레시 모드를 고릅니다.",
        imageFrame: "phone",
        images: [
            {
                src: "assets/purihair/measure_result.jpg",
                caption: "헤어 상태 진단",
                note: "냄새와 먼지 진단 결과, 리프레시 필요도를 보여 주고 그에 맞는 모드를 권합니다.",
                kind: "screen",
                frame: "phone"
            },
            {
                src: "assets/purihair/refresh_mode_select.jpg",
                caption: "리프레시 모드",
                note: "날씨로 고른 추천 모드와 외출·출근 같은 상황별 모드 중에서 선택합니다.",
                kind: "screen",
                frame: "phone"
            },
            {
                src: "assets/purihair/refresh_result.jpg",
                caption: "리프레시 결과",
                note: "리프레시 전후의 먼지와 냄새 변화를 막대로 비교합니다.",
                kind: "screen",
                frame: "phone"
            },
            {
                src: "assets/purihair/history1.jpg",
                caption: "기록 리포트",
                note: "오늘 한 리프레시와 청결도 변화를 모으고, 같은 패턴이 반복되면 루틴 등록을 제안합니다.",
                kind: "screen",
                frame: "phone"
            },
            {
                src: "assets/purihair/device_manage1.jpg",
                caption: "디바이스 관리",
                note: "배터리, 필터, 향 카트리지 잔량을 기기 한 대 기준으로 확인합니다.",
                kind: "screen",
                frame: "phone"
            },
            {
                src: "assets/purihair/calendar1.jpg",
                caption: "로컬 캘린더",
                note: "휴대폰 캘린더를 연결해 오늘 일정을 읽고, 리프레시와 측정 추천에 반영합니다.",
                kind: "screen",
                frame: "phone"
            }
        ],
        title: "PuriHair — LG 퓨리헤어",
        summary: "머리카락에 남은 냄새를 향으로 덮지 않고, 공기로 줄이는 LG 퓨리헤어의 앱입니다.",
        highlights: ["LG DX School 우수상", "홈 · 측정 · 리프레시 · 기록"],
        overview: [
            "LG DX School 5기 1반 5팀 프로젝트입니다. 팀 이름은 정상인소유지이고, 우수상을 받았습니다.",
            "팀 조사는 전처리 109,403건과 머리 냄새 글 24,196건으로 문제를 좁혔습니다. 설문에서 바로 해결하지 못한 비율은 88.2%였습니다.",
            "앱의 홈, 측정, 리프레시, 기록과 일정 분류는 제가 구현했습니다."
        ],
        role: [
            "홈, 측정, 리프레시, 기록 화면과 화면 사이 이동을 Flutter로 구현했습니다.",
            "배터리·필터·향 상태, 날씨 추천, 사용 전후 결과, 기록을 한 흐름으로 이었습니다.",
            "Gemini로 오늘 일정을 외출, 출근, 운동으로 나눠 추천에 반영했습니다."
        ],
        stackWhy: [
            { name: "Flutter", why: "홈부터 기록까지 한 모바일 앱으로 구현합니다." },
            { name: "go_router", why: "진단, 모드 선택, 결과, 기록의 이동 경로를 고정합니다." },
            { name: "Supabase", why: "로그인 세션과 사용 기록을 저장합니다." },
            { name: "Gemini API", why: "일정 제목을 외출, 출근, 운동으로 분류합니다." }
        ],
        troubleshooting: [
            {
                problem: "캘린더 제목만 보고는 어떤 리프레시를 권할지 정할 수 없었습니다.",
                cause: "외출, 출근, 운동이 일정 제목 한 줄에 섞여 있었습니다.",
                fix: "Gemini가 일정을 세 상황으로 나누고, 홈 추천과 모드 선택에 넣었습니다.",
                result: "추천이 날씨뿐 아니라 오늘 일정까지 반영합니다."
            }
        ],
        ai: [
            "일정 분류에 Gemini API를 썼습니다. 범주는 외출, 출근, 운동입니다.",
            "협업과 코드 유지에는 Cursor Rules와 Codex AGENT.md를 썼습니다. 폴더 구조, 사용 프레임워크, 상태관리, 네이밍, 파일 위치, 공통 컴포넌트 사용을 적어 두고, AI가 그 기준 안에서만 코드를 만들게 했습니다.",
            "Flutter에 익숙하지 않은 팀원도 기존 구조를 크게 해치지 않는 기능은 이 규칙 안에서 붙일 수 있었고, 사람마다 다른 작성 방식으로 생기는 수정을 줄였습니다.",
            "109,403건, 24,196건, 88.2%는 팀 문제 정의에 쓰인 수치입니다."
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
            { label: "최종 산출문서", url: "docs/purihair/5기_DX_1반5팀_최종산출문서.pdf" }
        ]
    },
    "ax-single-household": {
        category: "AX · Experience Planning",
        logo: "assets/logo/logo-ax.png?v=6",
        image: "assets/ax-single-household/cover.jpg",
        imageCaption: "컨셉 표지",
        imageNote: "한 줄은 ‘당신의 무드, 이웃과 싱크하세요’입니다. 조명이 이웃과 같은 콘텐츠의 분위기를 맞추는 장면입니다.",
        imageKind: "screen",
        imageFrame: "slide",
        images: [
            {
                src: "assets/ax-single-household/problem.jpg",
                caption: "문제와 고객",
                note: "1인가구의 외로움을 문제로 두고, 생활 태도와 활동 지향으로 고객을 나눈 장표입니다.",
                kind: "screen",
                frame: "slide"
            },
            {
                src: "assets/ax-single-household/concept.jpg",
                caption: "함께 보기",
                note: "같은 영상을 함께 보면서 반응을 주고받는 경험입니다. 대상은 가벼운 연결을 원하는 1인가구입니다.",
                kind: "screen",
                frame: "slide"
            }
        ],
        title: "WE:SEE — 외로운 1인가구를 위한 감성 연결",
        summary: "혼자 사는 사람의 외로움을, 같이 보고 무드를 맞추는 경험으로 바꾼 LG 기획입니다.",
        highlights: ["텍스트 434,814건", "SBERT · 군집 4"],
        overview: [
            "WE:SEE는 1인가구가 부담 없이 연결감을 느끼게 하는 감성 경험입니다. 한 줄은 ‘당신의 무드, 이웃과 싱크하세요’입니다.",
            "커뮤니티와 영상 텍스트 434,814건을 모았습니다. SBERT와 계층 군집으로 고객을 네 집단으로 나눈 뒤, 함께 보기와 무드 싱크로 묶었습니다."
        ],
        role: [
            "크롤링 코드를 만들어 팀원에게 나누고, 모인 텍스트를 수합했습니다.",
            "전처리 기준을 세우고, 그 기준으로 글을 전처리했습니다.",
            "임베딩과 군집은 실무를 맡은 팀원과 함께 돌렸고, 성능 비교는 제가 메인으로 했습니다.",
            "비교 끝에 고른 고객은 가벼운 연결을 원하는 28세 직장인이고, 그 경험은 함께 보기와 무드 싱크입니다."
        ],
        stackWhy: [
            { name: "텍스트 전처리", why: "URL, 중복, 너무 짧은 글을 걷어 내고 고객 문장만 남깁니다." },
            { name: "SBERT", why: "단어 개수 대신 문장 의미로 감정 글을 묶습니다." },
            { name: "계층 군집", why: "해석이 되는 네 개 집단으로 고객을 나눕니다." },
            { name: "경험 설계", why: "분석 결과를 함께 보기와 무드 싱크 경험으로 옮깁니다." }
        ],
        troubleshooting: [
            {
                problem: "커뮤니티 글만 쌓아 두면 어떤 경험을 만들지가 보이지 않았습니다.",
                cause: "짧은 글과 잡음이 섞여 누구의 하루인지 갈리지 않았습니다.",
                fix: "전처리 뒤 임베딩과 군집을 비교하고, SBERT와 계층 군집 4개로 고정했습니다.",
                result: "혼자 있어도 연결된 기분을 핵심으로 하는 WE:SEE 컨셉이 나왔습니다."
            }
        ],
        aiTitle: "고객 경험·니즈 분석",
        ai: [
            "커뮤니티, 댓글, 블로그 글 434,814건을 문장 벡터로 바꾸고 군집으로 나눠, 1인가구의 경험과 니즈를 읽었습니다.",
            "임베딩은 SBERT, 군집은 계층 군집 4개입니다. 이 집단이 함께 보기와 무드 싱크의 근거입니다."
        ],
        compare: {
            note: "Silhouette score와 noise ratio를 함께 보고, 집단이 고객 경험으로 읽히는 조합을 골랐습니다.",
            groups: [
                {
                    caption: "임베딩",
                    head: ["방법", "글을 숫자로 바꾸는 방식", "선택"],
                    rows: [
                        ["TF-IDF", "단어가 그 글에서 얼마나 도드라지는지", "비교"],
                        ["Doc2Vec", "글 하나를 벡터 하나로 학습", "비교"],
                        ["SBERT", "문장 의미가 가까운 글을 가깝게 둠", "최종"],
                        ["KoBERT", "한국어 문장 모델로 임베딩", "비교"],
                        ["KoSimCSE", "문장 유사도로 임베딩", "비교"]
                    ]
                },
                {
                    caption: "군집",
                    head: ["방법", "집단을 나누는 방식", "선택"],
                    rows: [
                        ["HDBSCAN", "밀도가 높은 덩어리만 남기고 나머지는 노이즈", "비교"],
                        ["DBSCAN", "밀도 기준으로 이웃을 묶음", "비교"],
                        ["K-Means", "정한 개수의 중심에 글을 나눔", "비교"],
                        ["Hierarchical Clustering", "가까운 글부터 묶어 집단 수를 고름", "최종 · 4개"]
                    ]
                }
            ]
        },
        links: [
            { label: "GitHub", url: "https://github.com/rlatkdwns575/DCX_Loneliness_Solution" },
            { label: "최종 기획", url: "docs/ax-single-household/1반_4팀_외로운 1인가구를 위한 감성 연결 경험.pdf" }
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
const projectHighlights = document.querySelector("#project-highlights");
const projectLead = document.querySelector("#project-lead");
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

function renderHighlights(items) {
    projectHighlights.innerHTML = "";
    if (!items || !items.length) {
        projectHighlights.classList.add("hidden");
        return;
    }
    projectHighlights.classList.remove("hidden");
    items.forEach((item) => projectHighlights.appendChild(el("span", null, item)));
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

    const hasAnalysis = (project.ai && project.ai.length) || project.compare;
    setSection(projectAi, project.aiTitle || "AI를 쓴 곳", hasAnalysis ? (container) => {
        if (project.ai && project.ai.length) fillList(container, project.ai);
        if (project.compare) renderCompare(container, project.compare);
    } : null);
}

function renderCompare(container, compare) {
    (compare.groups || []).forEach((group) => {
        const block = el("div", "compare-block");
        if (group.caption) block.appendChild(el("h3", null, group.caption));
        const table = el("table", "data-table is-wrap");
        if (group.head) {
            const thead = document.createElement("thead");
            const tr = document.createElement("tr");
            group.head.forEach((head) => tr.appendChild(el("th", null, head)));
            thead.appendChild(tr);
            table.appendChild(thead);
        }
        const tbody = document.createElement("tbody");
        (group.rows || []).forEach((cells) => {
            const tr = document.createElement("tr");
            cells.forEach((cell, index) => {
                const td = el("td", null, cell);
                if (index === cells.length - 1 && String(cell).indexOf("최종") === 0) td.classList.add("is-after");
                tr.appendChild(td);
            });
            tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        const scroll = el("div", "table-scroll");
        scroll.appendChild(table);
        block.appendChild(scroll);
        container.appendChild(block);
    });
    if (compare.note) container.appendChild(el("p", "metric-note", compare.note));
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
            note: project.imageNote || "",
            kind: project.imageKind || "screen",
            frame: project.imageFrame || "board"
        });
    }
    (Array.isArray(project.images) ? project.images : []).forEach((item) => {
        if (!item || !item.src || item.src === project.image) return;
        items.push({
            src: item.src,
            caption: item.caption || "",
            note: item.note || "",
            kind: item.kind || "screen",
            frame: item.frame || project.imageFrame || "board"
        });
    });
    return items;
}

function mediaFigure(item, project) {
    const figure = el("figure", "shot");
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.caption || project.title;
    img.loading = "lazy";
    figure.appendChild(img);
    if (item.caption || item.note) {
        const copy = el("figcaption", "shot-copy");
        if (item.caption) copy.appendChild(el("strong", null, item.caption));
        if (item.note) copy.appendChild(el("p", null, item.note));
        figure.appendChild(copy);
    }
    return figure;
}

function renderMedia(project) {
    const items = collectMedia(project);
    const screens = items.filter((item) => item.kind !== "chart");
    const charts = items.filter((item) => item.kind === "chart");

    projectLead.innerHTML = "";
    projectLead.classList.add("hidden");

    projectScreens.innerHTML = "";
    if (!screens.length) {
        projectScreens.classList.add("hidden");
    } else {
        projectScreens.classList.remove("hidden");
        projectScreens.appendChild(el("h2", null, "화면"));
        const frames = [];
        screens.forEach((item) => {
            const frame = item.frame || "board";
            if (!frames.includes(frame)) frames.push(frame);
        });
        frames.forEach((frame) => {
            const group = screens.filter((item) => (item.frame || "board") === frame);
            const grid = el("div", "shot-set is-" + frame);
            group.forEach((item) => grid.appendChild(mediaFigure(item, project)));
            projectScreens.appendChild(grid);
        });
    }

    projectCharts.innerHTML = "";
    if (!charts.length) {
        projectCharts.classList.add("hidden");
    } else {
        projectCharts.classList.remove("hidden");
        projectCharts.appendChild(el("h2", null, "성능 그래프"));
        projectCharts.appendChild(el("p", "chart-hint", "그래프를 누르면 크게 볼 수 있습니다."));
        const list = el("div", "shot-set is-chart");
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

    renderHighlights(project.highlights);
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
    lightboxCaption.textContent = [item.caption, item.note].filter(Boolean).join(" — ");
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
