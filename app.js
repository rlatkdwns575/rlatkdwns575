const projectData = {
    "jaso-supporter": {
        category: "AI Agent · Full Stack",
        logo: "assets/logo/logo-jaso.png?v=6",
        title: "JasoSupporter — 자소서·커리어 AI 코치",
        summary: "경험을 사실 카드로 남기고, 로컬 Ollama가 생성하는 동안 그 카드와 지원 기록을 조회해 자소서와 면접 답을 이어가는 코치입니다.",
        highlights: ["로컬 Ollama qwen3.8:27b", "조회 도구 최대 2회"],
        image: "assets/jasosupporter/Jasosupporter_home.png",
        imageCaption: "홈",
        imageNote: "경험, 자소서, 면접, 지원 현황과 코칭 입력을 한 화면에서 봅니다.",
        imageFrame: "board",
        images: [
            {
                src: "assets/jasosupporter/jasosupporter_experience.png",
                caption: "경험 정리",
                note: "학력, 경력, 어학, 경험을 사실 카드로 남깁니다.",
                kind: "screen",
                frame: "board"
            },
            {
                src: "assets/jasosupporter/jasosupporter_master.png",
                caption: "마스터 자소서",
                note: "문항별로 초안을 쓰고, 경험 사실에 맞춰 다듬습니다.",
                kind: "screen",
                frame: "board"
            },
            {
                src: "assets/jasosupporter/jasosupporter_interview.png",
                caption: "면접 대비",
                note: "예상 질문과 답변 초안을 경험 근거로 준비합니다.",
                kind: "screen",
                frame: "board"
            }
        ],
        overview: [
            "경험과 스펙을 카드로 저장하면, 그 카드가 마스터 자소서, 면접 답, 지원 기록으로 이어집니다.",
            "Windows 앱이 이 PC의 Ollama로 문장을 생성합니다. 생성 중 경험 카드나 지원 기록이 필요하면 FastAPI로 최대 2회 조회하고, 조회한 사실로 답을 이어갑니다."
        ],
        role: [
            "경험 카드에서 지원 기록까지 이어지는 제품 흐름 설계",
            "Flutter 화면과 FastAPI 로그인·데이터·프롬프트·조회 도구 연동",
            "Windows 로컬 Ollama 생성과 조회 도구 루프 구성",
            "QLoRA 학습 데이터, ART 과제·출력 형식 프롬프트, 근거 검증 구성"
        ],
        blocks: [
            {
                title: "모델 구조",
                paragraphs: [
                    "앱은 순정 qwen3.8:27b 하나로 생성합니다. ART 과제 네 개와 출력 형식 네 개는 같은 모델의 시스템 프롬프트입니다. 생성이 끝나면 모든 형식의 답을 FastAPI /chat/ground가 선택 카드와 지원 기록에 대조합니다.",
                    "QLoRA는 같은 베이스 Qwen/Qwen3.8-27B로 설정되어 있습니다. 27B 어댑터와 jaso-coach-27b 태그는 아직 없고, 앱은 학습 태그를 호출하지 않습니다."
                ],
                figure: {
                    src: "assets/jasosupporter/JasoSupporter_Model_Architecture.png",
                    caption: "모델 구조",
                    kind: "diagram"
                },
                groupLayout: "columns",
                groups: [
                    {
                        title: "현재 추론",
                        wide: true,
                        rows: [
                            ["생성 모델", "순정 qwen3.8:27b"],
                            ["코치 이름", "jaso-coach"],
                            ["호출", "스타일을 바꿔도 같은 qwen3.8:27b를 호출합니다."],
                            ["학습 태그", "jaso-coach-27b는 어댑터가 생긴 뒤에 따로 등록합니다."]
                        ]
                    },
                    {
                        title: "QLoRA 설정",
                        wide: true,
                        note: "설정만 있습니다. 앱이 호출하는 모델은 순정 qwen3.8:27b입니다.",
                        rows: [
                            ["베이스", "Qwen/Qwen3.8-27B"],
                            ["양자화", "4bit NF4, double quant, bf16"],
                            ["LoRA", "rank 16, alpha 32, dropout 0.05"],
                            ["대상", "q, k, v, o, gate, up, down"],
                            ["학습", "2 epoch, lr 1e-4, seq 4096, 유효 배치 16"],
                            ["손실", "assistant 토큰만 계산"],
                            ["게이트", "train 200행, val 20행, 행동 태스크 35% 이상"]
                        ]
                    },
                    {
                        title: "ART 과제",
                        note: "프롬프트는 언어, 과제, 사실 규칙, 조회 도구, 출력 형식 순입니다.",
                        rows: [
                            ["경험 정리", "메모를 표로 바꾸고, 빈 칸을 질문합니다."],
                            ["마스터 자소서", "선택 경험으로 초안을 쓰고, 없는 수치를 빼고 고칩니다."],
                            ["면접", "예상 질문, 답변 초안, 꼬리 위험, 빈 정보를 말합니다."],
                            ["채용·지원", "저장된 지원 기록과 공고만 정리하고, 경험을 연결합니다."]
                        ]
                    },
                    {
                        title: "출력 형식",
                        note: "같은 qwen3.8:27b에서 사실은 유지하고 강조만 바꿉니다.",
                        rows: [
                            ["Jaso-Balance", "사실 고정, 문항 적합성과 의미"],
                            ["Jaso-Evidence", "수치, 전후, 역할, 결과. 없는 숫자는 미입력"],
                            ["Jaso-Insight", "판단, 배운 점, 직무 연결"],
                            ["Jaso-Scan", "두괄식 목록, 수식어 축소"]
                        ]
                    },
                    {
                        title: "근거 검증",
                        wide: true,
                        note: "출력 형식을 가리지 않고, 생성이 끝난 답에 적용합니다.",
                        rows: [
                            ["경로", "POST /chat/ground"],
                            ["허용 출처", "선택 경험 카드, 저장된 지원 기록, 붙인 공고, 도구 결과"],
                            ["제외", "사용자 요청에만 있는 숫자·역할·성과·도구"],
                            ["처리", "카드에 없는 값은 미입력으로 두거나 확인 질문으로 돌립니다."]
                        ]
                    }
                ]
            },
            {
                title: "평가",
                paragraphs: [
                    "평가는 사실성, 문항 적합·인사이트, 구조·출력 형식을 따로 봅니다. 결과는 자동 평가 기반 성능입니다."
                ],
                figure: {
                    src: "assets/jasosupporter/JasoSupporter_Evaluation_Architecture.png",
                    caption: "평가 구조",
                    kind: "diagram"
                },
                groupLayout: "columns",
                groups: [
                    {
                        title: "비교 조건",
                        wide: true,
                        rows: [
                            ["생성 모델", "순정 qwen3.8:27b"],
                            ["결과 표기", "자동 평가 기반 성능"],
                            ["학습 비교", "27B 어댑터가 생기기 전에는 전후 수치를 적지 않습니다."],
                            ["세트", "64건은 실험 설계이고, 아직 모델 평가를 실행하지 않았습니다."]
                        ]
                    },
                    {
                        title: "평가 축",
                        rows: [
                            ["사실성", "FActScore. 수치·단위·대상·역할을 나눈 뒤 근거를 확인합니다. 허위가 하나라도 있으면 실패입니다."],
                            ["문항 적합·인사이트", "TICK. 생성 전에 고정한 체크리스트를 별도 모델이 Yes/No로 판정합니다."],
                            ["구조·출력 형식", "IFEval. 글자 수, 문단, 번호, 필수 항목, 도구 호출, 형식별 계약을 코드로 검사합니다."]
                        ]
                    },
                    {
                        title: "보고 지표",
                        rows: [
                            ["사실성 위반율", "근거 없는 사실이 하나라도 있는 답의 비율"],
                            ["사실 보존율", "카드에 있는 사실이 답이나 확인 질문에 남은 비율"],
                            ["문항 적합률", "고정 체크리스트를 통과한 답의 비율"],
                            ["형식 준수율", "규칙 검사를 통과한 답의 비율"],
                            ["미확정률", "평가기 판정이 엇갈린 문항의 비율"]
                        ]
                    }
                ]
            }
        ],
        stackWhy: [
            { name: "Flutter · Riverpod", why: "카드, 자소서, 면접 화면의 상태를 한 앱에서 다룹니다." },
            { name: "FastAPI", why: "프롬프트를 만들고, 생성 중 경험 카드와 지원 기록을 조회합니다." },
            { name: "Ollama · qwen3.8:27b", why: "Windows에서 문장을 로컬로 생성합니다. jaso-coach는 코치 이름입니다." },
            { name: "PostgreSQL", why: "커리어 데이터와 채팅 기록을 서버에 남깁니다." }
        ],
        troubleshooting: [
            {
                problem: "자소서가 사용자가 말하지 않은 성과와 역할을 만들어 냈습니다.",
                cause: "모델이 경험 카드 밖의 문장까지 이어서 썼습니다.",
                fix: "생성 중 조회 표시가 나오면 FastAPI가 경험 카드나 지원 기록을 돌려줍니다. 조회는 최대 2회이고, 그 사실로 답을 이어갑니다.",
                result: "답에 들어가는 근거는 저장된 경험과 지원 기록입니다. 생성이 끝나면 모든 출력 형식의 답을 /chat/ground가 그 기록에 대조합니다."
            }
        ],
        ai: [
            "Windows 앱의 jaso-coach가 이 PC의 순정 Ollama qwen3.8:27b로 자소서와 면접 답을 생성합니다.",
            "생성 중 경험 조회나 지원 기록 조회가 나오면 FastAPI가 해당 기록을 읽고, 답을 이어갑니다. 조회는 최대 2회입니다.",
            "생성이 끝나면 모든 출력 형식의 답을 /chat/ground가 선택 카드와 지원 기록에 대조합니다."
        ],
        links: [
            { label: "앱 레포", url: "https://github.com/rlatkdwns575/JASOSUPPORTER" },
            { label: "학습·평가 레포", url: "https://github.com/rlatkdwns575/jasosupporter-ml" }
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
            }
        ],
        troubleCharts: [
            {
                src: "assets/isa_decision/perf-before-after.png",
                caption: "성능 개선 전후",
                note: "같은 walk-forward에서 Bootstrap과 Kronos-mini/light_mini의 AUC, 방향 적중, 매수 정밀도, 잘못된 매수를 비교합니다."
            },
            {
                src: "assets/isa_decision/perf-model-gate.png",
                caption: "모델 게이트",
                note: "후보의 AUC와 잘못된 매수를 나란히 봅니다. 전체 파인튜닝은 기각되고, 잘못된 매수가 0인 light_mini가 남습니다."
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
            "검색, 관심 종목, 매수·대기, 포트폴리오 배분 화면 구현",
            "세후 점수와 walk-forward 평가, 오탐 우선 기준의 모델 선정",
            "오탐이 남은 전체 파인튜닝 제외, 토크나이저 고정 light_mini를 서비스 모델로 채택"
        ],
        blocks: [
            {
                title: "모델 구조",
                paragraphs: [
                    "FinanceDataReader 시세를 Kronos-mini light_mini가 경로로 예측하고, ISA 세후 규칙으로 매수와 대기를 나눕니다. 화면은 Vercel의 Next.js, 추론은 Railway의 FastAPI입니다."
                ],
                figure: {
                    src: "assets/isa_decision/ISA_Decision_Helper_Model_Architecture.png",
                    caption: "모델 구조",
                    kind: "diagram"
                }
            }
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
        troubleMetrics: {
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
        ai: [
            "Kronos-mini가 가격 경로를 예측하고, 그 결과를 ISA 세후 매수 점수로 바꿉니다.",
            "전체 파인튜닝은 기각했습니다. 토크나이저를 고정한 light_mini만 남겼고, 잘못된 매수는 0입니다.",
            "화면에 나오는 순서는 이 점수의 정렬입니다."
        ],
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
            },
            {
                src: "assets/purihair/setting.jpg",
                caption: "설정 / 연동",
                note: "디바이스, 로컬 캘린더, 추천 알림과 소모품 교체 알림을 한곳에서 관리합니다.",
                kind: "screen",
                frame: "phone"
            }
        ],
        diagramsTitle: "구조",
        diagrams: [
            {
                src: "assets/purihair/Architecture.png",
                caption: "아키텍처",
                note: "앱은 Flutter입니다. 인증과 기록은 Supabase이고, 날씨·캘린더·Gemini는 앱 밖 입력입니다."
            },
            {
                src: "assets/purihair/ERD.png",
                caption: "ERD",
                note: "사용자, 기기, 소모품, 측정 결과, 리프레시 세션, 모드, 캘린더 일정을 나눕니다."
            }
        ],
        title: "PuriHair — LG 퓨리헤어",
        summary: "머리카락에 남은 냄새를 향으로 덮지 않고, 공기로 줄이는 LG 퓨리헤어의 앱입니다.",
        highlights: ["LG DX School 우수상", "측정 → 기록"],
        overview: [
            "LG DX School 5기 1반 5팀, 정상인소유지입니다. 우수상을 받았습니다.",
            "고객이 남긴 글을 AX로 읽어 니즈를 좁혔습니다. 전처리 109,403건 가운데 머리 냄새 글은 24,196건이었고, 설문에서 바로 해결하지 못한 비율은 88.2%였습니다. 향으로 덮는 대신 공기로 줄이는 쪽이 비어 있었습니다.",
            "LG 퓨리헤어 리프레셔와 연동하는 Flutter 앱입니다. 모발·두피 상태를 측정하고, 측정 결과와 날씨, 캘린더 일정으로 리프레시 모드를 권한 뒤 실행 결과와 사용 기록을 남깁니다. 모드는 규칙이 정하고 문장은 그 이유를 설명하게 두었더니, 추천이 흔들리지 않고 호출도 줄었습니다."
        ],
        role: [
            "feature-first 아키텍처 분리, 홈·측정·리프레시·기록·설정·인증 MVP 구현",
            "Supabase Auth·PostgreSQL·Realtime과 data/api 설계, 측정·리프레시 세션 CRUD",
            "측정·날씨·캘린더 기반 리프레시 추천 파이프라인. 모드 선정은 규칙과 fallback, 문구 생성은 Gemini",
            "로컬 캘린더, 루틴 알림, 날씨 API 연동",
            "디자인·기능·어휘 검수, 단위·위젯 테스트와 dart format·flutter analyze·flutter test 운영"
        ],
        stackWhy: [
            { name: "Flutter", why: "홈, 측정, 리프레시, 기록, 설정, 인증을 feature-first로 나눕니다." },
            { name: "Supabase", why: "인증, PostgreSQL, Realtime으로 측정·리프레시 세션을 저장합니다." },
            { name: "Gemini API", why: "일정을 외출·출근·운동으로 나누고, 추천 배너 문구를 만듭니다." },
            { name: "OpenWeather · 캘린더", why: "날씨와 휴대폰 일정을 모드 규칙의 입력으로 씁니다." }
        ],
        troubleshooting: [
            {
                problem: "모드까지 Gemini에 맡기면 추천 한 번에 모델 호출이 두 번 나갔습니다.",
                cause: "모드 선정과 배너 문구가 둘 다 생성 호출이었습니다. 같은 측정·날씨·일정이어도 다시 불렀습니다.",
                fix: "모드는 측정, 날씨, 캘린더 규칙과 fallback이 정합니다. Gemini는 그 모드의 배너 문구만 만듭니다. 같은 서명은 1시간 캐시로 건너뜁니다.",
                result: "화면 완료는 3.5초에서 1.2초, 토큰은 1,480에서 560으로 줄었습니다. 모드는 규칙이 고정합니다."
            }
        ],
        callShift: {
            note: "변경 전 화면 완료는 입력에 따라 2.8–4.2초였습니다. 3.5초는 그 중간이고, 토큰은 날씨·일정·측정값으로 한 줄을 만드는 대표값입니다.",
            table: {
                head: ["항목", "변경 전", "변경 후", "개선"],
                rows: [
                    ["추천 모드 표시", "2.1초", "0.2초", "90%"],
                    ["추천 문구 표시", "1.4초", "1.0초", "29%"],
                    ["화면 완료", "3.5초", "1.2초", "66%"],
                    ["토큰", "1,480", "560", "62%"]
                ]
            }
        },
        ai: [
            "일정 분류에 Gemini API를 썼습니다. 범주는 외출, 출근, 운동입니다.",
            "추천 배너 문구도 Gemini가 만듭니다. 모드 선정은 측정·날씨·일정 규칙입니다.",
            "기기 컨셉 시제품의 모델링 이미지를 생성하는 데 썼습니다.",
            "협업과 코드 유지에는 Cursor Rules와 Codex AGENT.md를 썼습니다. 폴더 구조, 사용 프레임워크, 상태관리, 네이밍, 파일 위치, 공통 컴포넌트 사용을 적어 두고, AI가 그 기준 안에서만 코드를 만들게 했습니다.",
            "Flutter에 익숙하지 않은 팀원도 기존 구조를 크게 해치지 않는 기능은 이 규칙 안에서 붙일 수 있었고, 사람마다 다른 작성 방식으로 생기는 수정을 줄였습니다."
        ],
        validation: {
            title: "설계 범위",
            badge: "LG DX School · 우수상",
            table: {
                head: ["항목", "내용"],
                rows: [
                    ["앱 흐름", "측정 → 상태 분석 → 모드 추천 → 리프레시 → 결과 → 기록"],
                    ["모드", "측정·날씨·일정 규칙, 실패 시 fallback"],
                    ["문구", "Gemini · 같은 서명은 1시간 캐시"],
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
        title: "WE:SEE — 외로운 1인가구를 위한 감성 연결",
        summary: "혼자 사는 사람의 외로움을, 같이 보고 무드를 맞추는 경험으로 바꾼 LG 기획입니다.",
        highlights: ["텍스트 434,814건", "SBERT · 군집 4"],
        overview: [
            "혼자 살아도 완전히 끊기지 않게, 취향이 비슷한 이웃과 같은 콘텐츠를 보고 집 안 무드를 맞추는 LG 경험입니다. 한 줄은 ‘당신의 무드, 이웃과 싱크하세요’.",
            "무거운 만남 대신 함께 보기, 실시간 반응, 기존 관계 그룹, 무드 싱크로 연결감을 만듭니다."
        ],
        role: [
            "크롤링 코드 작성 및 팀 배포, 수집 텍스트 수합",
            "전처리 기준 수립 및 적용",
            "임베딩·군집 공동 수행, 성능 비교 주도"
        ],
        blocks: [
            {
                title: "데이터 수집",
                figure: {
                    src: "assets/ax-single-household/slide-collect.jpg"
                },
                paragraphs: [
                    "1인가구의 생활과 외로움이 적힌 글을 모으기 위해 크롤링 코드를 만들어 팀원에게 나눴습니다. 채널은 커뮤니티, 댓글, 블로그, 지식인이고, 키워드는 자취·원룸·혼밥과 외로움·우울·무기력입니다."
                ],
                table: {
                    head: ["구분", "건수", "채널"],
                    rows: [
                        ["1인가구 커뮤니티", "118,427", "에브리타임, 네이버 카페, 유튜브"],
                        ["외로움 감정", "135,980", "디시인사이드, 네이버 카페, 유튜브"],
                        ["네이버 Open API", "180,407", "블로그, 카페글, 지식인"],
                        ["합계", "434,814", "세 출처 합계"]
                    ]
                }
            },
            {
                title: "전처리",
                figure: {
                    src: "assets/ax-single-household/slide-preprocess.jpg"
                },
                paragraphs: [
                    "모은 글이 고객 경험을 왜곡하지 않도록 전처리 기준을 세우고, 그 기준으로 걸렀습니다. 임베딩 비교에 남은 문서는 21,066건입니다."
                ],
                items: [
                    "URL, HTML 태그, 이모지, 특수문자, 불용어, 중복을 제거했습니다.",
                    "이미지 위주이거나 너무 짧은 글은 빼냈습니다.",
                    "Kiwi 형태소 분석으로 명사, 동사, 형용사만 남겼습니다.",
                    "자취, 외로움처럼 1인가구 맥락의 표현은 따로 정리했습니다."
                ]
            },
            {
                title: "임베딩·군집",
                paragraphs: [
                    "전처리한 21,066건으로 임베딩과 군집을 비교했습니다. 실루엣이 가장 높은 KoSimCSE + HDBSCAN은 노이즈 비율 0.464, 군집 73개라 글을 거의 절반을 빼게 됩니다.",
                    "문서를 전부 쓰고 노이즈가 0인 SBERT + Hierarchical을 골랐습니다. 실루엣이 꺾이는 지점에서 집단 수를 4개로 고정했고, 네 집단은 관계 지향, 감정 소비, 라이프스타일 지향, 현실 도피입니다."
                ],
                compare: {
                    note: "같은 21,066건에서 비교한 상위 5개입니다. 고른 조합은 SBERT + Hierarchical입니다.",
                    groups: [
                        {
                            caption: "상위 5개 조합",
                            head: ["조합", "전체", "사용", "군집", "noise ratio", "silhouette"],
                            rows: [
                                { cells: ["KoSimCSE + HDBSCAN", "21,066", "11,283", "73", "0.464", "0.594"] },
                                { cells: ["SBERT + HDBSCAN", "21,066", "13,715", "66", "0.349", "0.530"] },
                                { cells: ["SBERT + Hierarchical", "21,066", "21,066", "8", "0.000", "0.419"], chosen: true },
                                { cells: ["KoSimCSE + Hierarchical", "21,066", "21,066", "8", "0.000", "0.362"] },
                                { cells: ["Doc2Vec + K-Means", "21,066", "21,066", "8", "0.000", "-0.001"] }
                            ]
                        }
                    ]
                }
            },
            {
                title: "감성·기회 분석",
                figure: {
                    src: "assets/ax-single-household/slide-opportunity.jpg"
                },
                paragraphs: [
                    "함께 보기, 그룹 시청, 콘텐츠로 잇는 관계는 중요도가 7점대이고 만족도는 3점대입니다. 기회가 가장 큰 자리는 감정 소비 군집의 함께 보기입니다."
                ]
            },
            {
                title: "페르소나",
                figure: {
                    src: "assets/ax-single-household/slide-persona.jpg"
                },
                paragraphs: [
                    "관계 지향 집단의 메인 고객은 28세 여성 진재희입니다. 대기업 신입 사원이고, 혼자 자취를 시작한 초보입니다.",
                    "낮가리는 E이고 서울에는 아직 친구가 없습니다. 퇴근 후 집이 적막하지만 새로운 관계는 부담스럽고, 취향이 비슷한 사람과 콘텐츠를 나누는 가벼운 연결을 원합니다."
                ]
            },
            {
                title: "서비스 정의",
                figure: {
                    src: "assets/ax-single-household/slide-service.jpg"
                },
                paragraphs: [
                    "서비스 정의는 마음 나눔으로 새로운 관계와 연결점을 찾는 1인가구입니다. 빈 자리였던 함께 보기를 기본으로 두고, 가벼운 관계와 기존 관계, 집 안 무드로 넓혔습니다."
                ],
                features: [
                    { name: "함께 보기", why: "같은 영상을 보면서 실시간 리액션과 음성으로 반응을 나눕니다." },
                    { name: "새 관계", why: "주간 루틴과 성향이 비슷한 시청 그룹으로 가벼운 연결을 만듭니다." },
                    { name: "기존 관계", why: "가족, 친한 친구, 지인 그룹의 일정과 목표를 함께 둡니다." },
                    { name: "무드 싱크", why: "취향과 행동에 맞춰 콘텐츠, 조명, 음악을 맞추고 친구와 공유합니다." }
                ]
            }
        ],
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
const projectDiagrams = document.querySelector("#project-diagrams");
const projectCharts = document.querySelector("#project-charts");
const projectValidation = document.querySelector("#project-validation");
const projectOverview = document.querySelector("#project-overview");
const projectRole = document.querySelector("#project-role");
const projectBriefs = document.querySelector("#project-briefs");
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

    renderBriefs(project);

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
        if (project.callShift) appendMetrics(container, project.callShift);
        if (project.troubleMetrics) appendMetrics(container, project.troubleMetrics);
        if (project.troubleCharts && project.troubleCharts.length) appendZoomSet(container, project.troubleCharts, project);
    } : null);

    const hasAnalysis = (project.ai && project.ai.length) || project.compare;
    setSection(projectAi, project.aiTitle || "AI를 쓴 곳", hasAnalysis ? (container) => {
        if (project.ai && project.ai.length) fillList(container, project.ai);
        if (project.compare) renderCompare(container, project.compare);
    } : null);
}

function appendBriefTable(section, tableData) {
    const table = el("table", "data-table is-wrap");
    if (tableData.head) {
        const thead = document.createElement("thead");
        const headRow = document.createElement("tr");
        tableData.head.forEach((head) => headRow.appendChild(el("th", null, head)));
        thead.appendChild(headRow);
        table.appendChild(thead);
    }
    const tbody = document.createElement("tbody");
    tableData.rows.forEach((cells) => {
        const tr = document.createElement("tr");
        cells.forEach((cell) => tr.appendChild(el("td", null, cell)));
        tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    const scroll = el("div", "table-scroll");
    scroll.appendChild(table);
    section.appendChild(scroll);
}

function renderBriefs(project) {
    projectBriefs.innerHTML = "";
    if (!project.blocks || !project.blocks.length) {
        projectBriefs.classList.add("hidden");
        return;
    }
    projectBriefs.classList.remove("hidden");
    project.blocks.forEach((block) => {
        const section = el("section", "project-block");
        section.appendChild(el("h2", null, block.title));
        (block.paragraphs || []).forEach((paragraph) => section.appendChild(el("p", "case-copy", paragraph)));
        if (block.figure) {
            const isDiagram = block.figure.kind === "diagram";
            const figure = el("figure", isDiagram ? "shot brief-figure is-diagram" : "shot brief-figure");
            const img = document.createElement("img");
            img.src = block.figure.src;
            img.alt = block.figure.caption || block.title;
            img.loading = "lazy";
            figure.appendChild(img);
            if (isDiagram) {
                const copy = el("figcaption", "shot-copy");
                copy.appendChild(el("p", null, "그림을 누르면 크게 볼 수 있습니다."));
                figure.appendChild(copy);
            }
            bindZoom(figure, { src: block.figure.src, caption: block.figure.caption || block.title });
            section.appendChild(figure);
        }
        if (block.items && block.items.length) fillList(section, block.items);
        if (block.features && block.features.length) {
            const list = el("div", "stack-why");
            block.features.forEach((item) => {
                const row = el("div", "stack-why-row");
                row.appendChild(el("strong", null, item.name));
                row.appendChild(el("p", null, item.why));
                list.appendChild(row);
            });
            section.appendChild(list);
        }
        if (block.table && block.table.rows) appendBriefTable(section, block.table);
        if (block.groups && block.groups.length) {
            const grid = el("div", block.groupLayout === "columns" ? "brief-groups is-columns" : "brief-groups");
            block.groups.forEach((group) => {
                const wrap = el("div", group.wide ? "brief-group is-wide" : "brief-group");
                if (group.title) wrap.appendChild(el("h3", null, group.title));
                if (group.note) wrap.appendChild(el("p", "brief-note", group.note));
                (group.paragraphs || []).forEach((paragraph) => wrap.appendChild(el("p", "case-copy", paragraph)));
                if (group.rows && group.rows.length) {
                    const list = el("ul", "brief-list");
                    group.rows.forEach(([label, value]) => {
                        const item = el("li");
                        item.appendChild(el("strong", null, label));
                        item.appendChild(document.createTextNode(": " + value));
                        list.appendChild(item);
                    });
                    wrap.appendChild(list);
                }
                if (group.table && group.table.rows) appendBriefTable(wrap, group.table);
                grid.appendChild(wrap);
            });
            section.appendChild(grid);
        }
        if (block.compare) renderCompare(section, block.compare);
        projectBriefs.appendChild(section);
    });
}

function bindZoom(figure, item) {
    figure.classList.add("chart-figure");
    figure.tabIndex = 0;
    figure.setAttribute("role", "button");
    figure.setAttribute("aria-label", (item.caption || "확대") + " 확대");
    const open = () => openLightbox(item, figure);
    figure.addEventListener("click", open);
    figure.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            open();
        }
    });
}

function appendMetrics(container, metrics) {
    if (!metrics || !metrics.table || !metrics.table.rows) return;
    if (metrics.badge) container.appendChild(el("span", "result-badge", metrics.badge));
    const wide = metrics.table.head && metrics.table.head.length >= 3;
    if (wide) {
        const stats = el("div", "stat-row" + (metrics.table.rows.length >= 4 ? " is-dense" : ""));
        metrics.table.rows.forEach((cells) => {
            const afterIndex = cells.length >= 4 ? 2 : cells.length - 1;
            const card = el("div", "stat-card");
            card.appendChild(el("p", "stat-label", cells[0]));
            const nums = el("p", "stat-nums");
            nums.appendChild(el("span", "stat-before", cells[1]));
            nums.appendChild(el("span", "stat-arrow", "→"));
            nums.appendChild(el("span", "stat-after", cells[afterIndex]));
            card.appendChild(nums);
            stats.appendChild(card);
        });
        container.appendChild(stats);
    }
    const table = el("table", "data-table");
    if (metrics.table.head) {
        const thead = document.createElement("thead");
        const tr = document.createElement("tr");
        metrics.table.head.forEach((head) => tr.appendChild(el("th", null, head)));
        thead.appendChild(tr);
        table.appendChild(thead);
    }
    const tbody = document.createElement("tbody");
    metrics.table.rows.forEach((cells) => {
        const tr = document.createElement("tr");
        cells.forEach((cell, index) => {
            const td = el("td", null, cell);
            if (wide && index === cells.length - 1) td.classList.add("is-after");
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    const scroll = el("div", "table-scroll");
    scroll.appendChild(table);
    container.appendChild(scroll);
    if (metrics.note) container.appendChild(el("p", "call-note", metrics.note));
}

function appendZoomSet(container, items, project) {
    const block = el("div", "trouble-charts");
    block.appendChild(el("p", "chart-hint", "그래프를 누르면 크게 볼 수 있습니다."));
    const list = el("div", "shot-set is-chart");
    items.forEach((item) => {
        const figure = mediaFigure(item, project);
        bindZoom(figure, item);
        list.appendChild(figure);
    });
    block.appendChild(list);
    container.appendChild(block);
}

function renderDiagrams(project) {
    projectDiagrams.innerHTML = "";
    const items = project.diagrams || [];
    if (!items.length) {
        projectDiagrams.classList.add("hidden");
        return;
    }
    projectDiagrams.classList.remove("hidden");
    projectDiagrams.appendChild(el("h2", null, project.diagramsTitle || "구조"));
    const list = el("div", project.diagramsLayout === "stack" ? "shot-set is-chart" : "shot-set is-board");
    items.forEach((item) => {
        const figure = mediaFigure(item, project);
        bindZoom(figure, item);
        list.appendChild(figure);
    });
    projectDiagrams.appendChild(list);
}

function renderCompare(container, compare) {
    (compare.groups || []).forEach((group) => {
        const block = el("div", "compare-block");
        if (group.caption) block.appendChild(el("h3", null, group.caption));
        const table = el("table", "data-table is-metrics");
        if (group.head) {
            const thead = document.createElement("thead");
            const tr = document.createElement("tr");
            group.head.forEach((head) => tr.appendChild(el("th", null, head)));
            thead.appendChild(tr);
            table.appendChild(thead);
        }
        const tbody = document.createElement("tbody");
        (group.rows || []).forEach((row) => {
            const cells = Array.isArray(row) ? row : row.cells;
            const tr = document.createElement("tr");
            if (row.chosen) tr.classList.add("is-chosen");
            cells.forEach((cell, index) => {
                const td = el("td", null, cell);
                if (row.chosen && index === cells.length - 1) td.classList.add("is-after");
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
    if (compare.note) container.appendChild(el("p", "compare-note", compare.note));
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
    appendMetrics(container, validation);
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
        projectScreens.appendChild(el("h2", null, project.mediaTitle || "화면"));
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
    renderDiagrams(project);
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

function fitLightboxImage() {
    if (!lightboxImg.naturalWidth) return;
    const dpr = window.devicePixelRatio || 1;
    const sharpCss = lightboxImg.naturalWidth / dpr;
    const nativeCss = lightboxImg.naturalWidth;
    const maxCss = Math.min(window.innerWidth - 48, Math.max(sharpCss, Math.min(nativeCss, 1100)));
    lightboxImg.style.maxWidth = Math.round(maxCss) + "px";
}

function openLightbox(item, trigger) {
    lightboxReturnFocus = trigger || document.activeElement;
    lightboxImg.onload = fitLightboxImage;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || "";
    lightboxCaption.textContent = [item.caption, item.note].filter(Boolean).join(" — ");
    lightbox.classList.remove("hidden");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    if (lightboxImg.complete) fitLightboxImage();
    lightboxClose.focus();
}

function closeLightbox() {
    if (!lightbox) return;
    const wasOpen = !lightbox.classList.contains("hidden");
    lightbox.classList.add("hidden");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    lightboxImg.removeAttribute("src");
    lightboxImg.style.maxWidth = "";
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
