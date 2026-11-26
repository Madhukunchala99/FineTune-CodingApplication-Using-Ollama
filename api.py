import os
import torch
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import AutoTokenizer, AutoModelForCausalLM
 
# Your fine-tuned model folder (created by train.py)
MODEL_PATH = './tinyllama-coding-model'
# Base model on Hugging Face (note: NO './' in front)
BASE_MODEL = 'TinyLlama/TinyLlama-1.1B-Chat-v1.0'
 
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_methods=['*'],
    allow_headers=['*'],
)
 
# Decide where to load from
has_model = os.path.exists(os.path.join(MODEL_PATH, 'config.json')) and (
    os.path.exists(os.path.join(MODEL_PATH, 'model.safetensors'))
    or os.path.exists(os.path.join(MODEL_PATH, 'pytorch_model.bin'))
)
has_tokenizer = (
    os.path.exists(os.path.join(MODEL_PATH, 'tokenizer.json'))
    or os.path.exists(os.path.join(MODEL_PATH, 'tokenizer.model'))
)
 
model_source = MODEL_PATH if has_model else BASE_MODEL
tokenizer_source = MODEL_PATH if has_tokenizer else BASE_MODEL
 
if not has_model:
    print('WARNING: fine-tuned model not found. Using the base model. Run train.py first.')
 
print('Loading model from:', model_source)
print('Loading tokenizer from:', tokenizer_source)
 
tokenizer = AutoTokenizer.from_pretrained(tokenizer_source)
model = AutoModelForCausalLM.from_pretrained(model_source)
model.eval()
model.generation_config.max_length = None  # we use max_new_tokens instead
print('Model ready.')
 
 
class Question(BaseModel):
    prompt: str
 
 
@app.get('/')
def health():
    return {'status': 'ok', 'model': model_source}
 
 
@app.post('/ask')
def ask(data: Question):
    # Same format used in training
    text = f'Instruction: {data.prompt}\nAnswer:'
    inputs = tokenizer(text, return_tensors='pt')
 
    with torch.no_grad():
        outputs = model.generate(
            **inputs,
            max_new_tokens=2048,
            temperature=0.2,
            top_p=0.9,
            do_sample=True,
            repetition_penalty=1.1,
            pad_token_id=tokenizer.eos_token_id,
           
        )
 
    # Keep only the newly generated tokens (not the question)
    new_tokens = outputs[0][inputs['input_ids'].shape[1]:]
    answer = tokenizer.decode(new_tokens, skip_special_tokens=True).strip()
    return {'response': answer}
 