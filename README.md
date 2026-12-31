# 👋 Hi, I'm Sangjune Kim!

* 🎓 Physics & Astronomy + Software Engineering
* 🤖 AI Engineer | AI Agent Developer
* 🌱 Building AI-powered services from **data to real-world applications**

---

> ### [▶ 포트폴리오 웹사이트 바로가기](https://rlatkdwns575.github.io/rlatkdwns575/)
>
> 데이터·AI 프로젝트를 인터랙티브하게 정리한 포트폴리오 사이트입니다. (프로젝트 카드를 클릭하면 검증·성과, 기술 스택, 구조, 링크를 볼 수 있습니다.)

---

## 🧑‍💻 About Me

* 🔭 Interested in **AI Engineering, LLM, RAG, and AI Agents**
* 📊 Experienced in **Data Analysis, Machine Learning, and AI Service Development**
* 🏗️ Interested in designing efficient **data structures and service architectures**
* 🚀 I enjoy turning AI models and data into **usable end-to-end services**
* 🌱 Currently exploring **Next.js + FastAPI services, quantitative model gates, Agentic AI, and RAG evaluation**

---

## 🧰 Tech Stack

### ⭐ Main

- **Language:** `Python` `Dart` `TypeScript`
- **AI & Data:** `LLM` `RAG` `Ollama` `qwen3.8:27b` `QLoRA SFT` `PyTorch` `Kronos` `walk-forward eval`
- **App & Services:** `Flutter` `Next.js` `FastAPI` `Supabase` `Gemini API`
- **Infra & Workflow:** `Docker` `Vercel` `Railway` `Git` `GitHub`

### 📘 Secondary

- **Languages:** `Java` `C` `C++` (coursework)
- **Frameworks & Tools:** `LangChain` `Spring` `MySQL` `Figma` `Matplotlib`

---

# 🛠️ Main Projects

## 🌬️ [LG Hair Refresher](https://github.com/rlatkdwns575/LG_HAIR_REFRESHER)

> **AI & Data-driven personalized hair refresh service**

* 🏆 **LG DX School Project – Excellence Award**
* 📱 Developed a Flutter-based mobile application connected with a hair refresher device
* 📊 Analyzed hair odor, dust, pollution level, weather, and schedule data
* 🤖 Designed personalized refresh mode recommendation logic
* 🗓️ Integrated external environment and calendar information for pollution prediction
* 🏗️ Designed application architecture, database structure, and core service flow

**Tech Stack**

`Flutter` `Dart` `go_router` `Supabase` `Figma` `Python` `Gemini API`

---

## 🤖 [JASOSUPPORTER](https://github.com/rlatkdwns575/JASOSUPPORTER)

> **Local Ollama coach that looks up experience and application records while it writes**

* 📚 Stores experience, essays, interviews, and applications as reusable career records
* 🧠 The app generates with stock local Ollama `qwen3.8:27b`. QLoRA is configured for the same base, `Qwen/Qwen3.8-27B` (4-bit NF4, rank 16, assistant-token loss). The 27B adapter and `jaso-coach-27b` tag are not trained yet, and the app does not call a trained tag
* 🗂️ ART tasks follow the screen: experience notes, master essay, interview, and job application. The system prompt adds language, task, fact rules, lookup tools, and output format
* 🪟 `Jaso-Balance`, `Jaso-Evidence`, `Jaso-Insight`, and `Jaso-Scan` change only the output contract on the same `qwen3.8:27b` model
* 🔁 During generation, the client calls FastAPI up to twice to look up experience cards or application records, then continues the answer from those facts
* 🔎 After generation, FastAPI `/chat/ground` checks every output format against the selected cards, saved applications, pasted postings, and tool results
* 📏 Evaluation combines FActScore for atomic factuality, TICK checklists for task fit, and IFEval-style code checks for length, structure, and output format. Results are automatic-eval scores, not human essay preference. The 64-item set is a design and has not been run. EvalOpt is kept as research history and is paused until human preference data exists. Unmeasured scores are not reported

**Tech Stack**

`Flutter` `FastAPI` `Ollama` `qwen3.8:27b` `PostgreSQL` `Python`

---

## 📈 [ISA Decision Helper](https://github.com/rlatkdwns575/Decision_Helper)

> **ISA ETF screener with Kronos path scores and after-tax buy/wait ranking**

* 🔁 Reframed stock-price prediction into an ISA **buy/wait** decision with after-tax scoring
* 🧠 Walk-forward gate: Bootstrap → Kronos-mini → **light_mini FT** (FP-first safety PASS)
* 🌐 Next.js UI (Vercel) + FastAPI inference (Railway), quality FT and GPU speed as separate tracks
* 🧪 Live: [isa-decision-helper.vercel.app](https://isa-decision-helper.vercel.app)

**Tech Stack**

`Next.js` `TypeScript` `FastAPI` `Python` `PyTorch` `Kronos` `FinanceDataReader` `Docker` `Vercel` `Railway`

---

## 🔬 Other Interests & Projects

* 📊 Data Analysis & Visualization
* 🧠 Machine Learning / Deep Learning
* 🔎 NLP & Embedding-based Data Analysis
* 🤖 LLM / RAG / AI Agent
* 🏗️ AI Service Architecture
* 📱 Mobile AI Applications

---

## 📫 Contact

* 💻 **GitHub**: [@rlatkdwns575](https://github.com/rlatkdwns575)
* 📧 **Email**: wb001223@gmail.com
* 🌐 **Blog**: [osotil.tistory.com](https://osotil.tistory.com/)

---

> **"From data to intelligence, from intelligence to service."**

I aim to build AI systems that go beyond generating answers —
**systems that solve real problems through data, structure, and intelligent services.**
