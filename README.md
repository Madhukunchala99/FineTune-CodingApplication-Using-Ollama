# Fine-Tuned LLaMA Coding Assistant

An AI-powered coding assistant built using a React frontend and FastAPI backend, with a TinyLlama 1.1B language model and LoRA-based fine-tuning.

## Project Overview

This project explores the development of a personalized AI coding assistant capable of generating programming solutions using a fine-tuned language model.

## Tech Stack

- **Frontend:** React 19
- **Backend:** FastAPI
- **Base Model:** TinyLlama 1.1B Chat
- **Fine-tuning:** LoRA using PEFT
- **Deep Learning:** PyTorch
- **Model Framework:** Hugging Face Transformers
- **Dataset:** JSONL

## Project Structure

```text
FineTune_Application_Using_Ollama/
├── api.py
├── train_phi2.py
├── generate_dataset.py
├── expanded_dataset.jsonl
├── requirements.txt
├── README.md
└── coding-ai-ui/
    ├── public/
    ├── src/
    └── package.json
```

## Features

- AI-powered coding assistance
- React-based user interface
- FastAPI backend integration
- Custom dataset preparation
- LoRA-based model fine-tuning
- Text generation using TinyLlama

## Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd FineTune_Application_Using_Ollama
```

### 2. Set up Python environment

```bash
python -m venv venv
```

Activate on Windows:

```powershell
venv\Scripts\activate
```

### 3. Install Python dependencies

```bash
pip install -r requirements.txt
```

### 4. Start the backend

```bash
uvicorn api:app --reload
```

Backend: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

### 5. Start the frontend

Open another terminal:

```bash
cd coding-ai-ui
npm install
npm start
```

Frontend: http://localhost:3000

## Model Fine-Tuning

The project uses LoRA (Low-Rank Adaptation) to fine-tune the TinyLlama 1.1B Chat model.

Run:

```bash
python generate_dataset.py
python train_phi2.py
```

The training script saves the fine-tuned adapter and tokenizer in:

```text
tinyllama-coding-model/
```

**Note:** The trained model files are not included in this repository. Run the training script to generate them locally before using the fine-tuned model with the API.

## Future Improvements

- Improve training dataset quality and size
- Enhance code generation accuracy
- Add conversation history
- Support multiple programming languages
- Deploy frontend and backend
- Publish fine-tuned model weights

## Author

Harshith Katta

## License

To be determined.