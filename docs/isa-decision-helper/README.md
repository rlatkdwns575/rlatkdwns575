# Decision Helper Workspace

```text
.
├── Currency_Decision_Helper/   # 기존 USD/KRW Transformer 매수 판단
└── ISA_Decision_Helper/        # ISA ETF 스크리너 웹 (Next.js + FastAPI + Kronos)
```

GitHub: https://github.com/rlatkdwns575/Decision_Helper

## ISA_Decision_Helper (메인)

국내상장 ETF **검색 스크리너** + Kronos/bootstrap 세후 점수로 **매수/대기 목록**을 만듭니다.

- UI: https://isa-decision-helper.vercel.app
- API: https://isa-api-production.up.railway.app

```bash
# API
cd ISA_Decision_Helper
python -m venv .venv && .venv\Scripts\activate
pip install -r requirements.txt -r api/requirements.txt
uvicorn api.main:app --reload --port 8000

# Web
cd web
npm install && npm run dev
```

## Currency_Decision_Helper

기존 환율 연구용 Streamlit 앱입니다. `cd Currency_Decision_Helper` 후 README를 따르세요.
