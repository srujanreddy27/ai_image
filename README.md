# AI Image Detector

A simple yet attractive web application to detect if an image is AI-generated or real.

## Prerequisites
- Python 3.8+
- Node.js & npm

## Setup & Run

### 1. Backend (FastAPI)
The backend handles the AI model and image processing.

```bash
cd backend
# Create virtual environment
python -m venv venv
# Activate virtual environment (Windows)
.\venv\Scripts\activate
# Install dependencies (this may take a while as it downloads PyTorch)
pip install -r requirements.txt
# Run the server
uvicorn main:app --reload
```
The backend will run at `http://127.0.0.1:8000`.

### 2. Frontend (React + Vite)
The frontend provides the user interface.

```bash
cd frontend
# Install dependencies
npm install
# Run the development server
npm run dev
```
The frontend will run at `http://localhost:5173` (usually).

## Usage
1. Open the frontend URL.
2. Upload an image.
3. Click "Analyze Image".
4. See the result!

## Tech Stack
- **Backend**: Python, FastAPI, Transformers (Hugging Face), PyTorch
- **Frontend**: React, Vite, CSS (Glassmorphism)
- **Model**: `umm-maybe/AI-image-detector` (or similar)
