# Madhu AI Coding Mentor 🚀

An AI-powered coding assistant built using React and FastAPI. It helps users understand programming concepts, practice Python, generate code, and improve their programming skills through AI-powered explanations.

## 🌐 Live Demo

- **Frontend:** https://coding-ai-ui-xi.vercel.app/
- **Backend API:** https://finetune-codingapplication-using-ollama.onrender.com/
- **API Documentation:** https://finetune-codingapplication-using-ollama.onrender.com/docs

## ✨ Features

- Ask programming questions in natural language.
- Generate Python programs and code examples.
- Understand programming concepts through step-by-step explanations.
- Review code and receive improvement suggestions.
- Interactive AI chat interface.
- Markdown-formatted responses and code blocks.
- Suggested prompts for beginners.
- Retry functionality for failed requests.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Backend | Python, FastAPI |
| AI Integration | Groq API |
| AI Model | openai/gpt-oss-20b |
| Model Fine-Tuning Experiments | TinyLlama, Transformers, PEFT, LoRA |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

```text
              User
               |
               v
       React Frontend
          (Vercel)
               |
               | HTTP POST /ask
               v
        FastAPI Backend
           (Render)
               |
               v
           Groq API
               |
               v
       AI Generated Response
               |
               v
        React Chat Interface
```

## 📂 Project Structure

```text
FineTune_Application_Using_Ollama/
│
├── api.py
├── generate_dataset.py
├── train_phi2.py
├── expanded_dataset.jsonl
├── requirements.txt
├── requirements-render.txt
├── README.md
│
└── coding-ai-ui/
    ├── public/
    ├── src/
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

## ⚙️ Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/Madhukunchala99/FineTune-CodingApplication-Using-Ollama.git

cd FineTune_Application_Using_Ollama
```

### 2. Backend Setup

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements-render.txt
```

Configure your Groq API key:

```powershell
$env:GROQ_API_KEY="your_groq_api_key"
```

Start FastAPI:

```bash
uvicorn api:app --reload --port 8000
```

Backend URL:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend Setup

Open another terminal:

```bash
cd coding-ai-ui
```

Install dependencies:

```bash
npm install
```

Start React:

```bash
npm start
```

Frontend URL:

```text
http://localhost:3000
```

For local development, configure `API_URL` in `src/App.js` to use:

```javascript
const API_URL = "http://127.0.0.1:8000/ask";
```

For the deployed application, use the Render backend URL.

## 🔌 API Endpoints

### GET `/`

Checks backend health and AI configuration.

### POST `/ask`

Accepts a user prompt and returns an AI-generated answer.

Request:

```json
{
  "prompt": "Write a Python program to check whether a number is prime."
}
```

Response:

```json
{
  "response": "Generated AI answer..."
}
```

## ☁️ Deployment

| Component | Platform |
|---|---|
| React Frontend | Vercel |
| FastAPI Backend | Render |
| AI Inference | Groq API |
| Source Code | GitHub |

The backend uses an environment variable named `GROQ_API_KEY`. API credentials are kept on the backend and are not exposed in frontend code.

**Note:** The deployed application currently uses Groq-hosted `openai/gpt-oss-20b` for inference. TinyLlama fine-tuning scripts and experiments are included separately; the fine-tuned checkpoint is not currently used by the live application.

## 🚀 Future Improvements

- Integrate the fine-tuned model into the deployed application.
- Add persistent chat history.
- Support additional programming languages.
- Improve code debugging and review capabilities.
- Add user authentication.
- Introduce automated testing and monitoring.

## 👨‍💻 Author

**Madhu Kunchala**

GitHub: https://github.com/Madhukunchala99

---

⭐ If you find this project useful, consider giving the repository a star!
