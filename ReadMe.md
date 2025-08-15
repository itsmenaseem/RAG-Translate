
# RAG-Translate: Document Q&A System

RAG-Translate is a Retrieval-Augmented Generation (RAG) system that allows users to upload documents and ask questions in multiple languages. The system retrieves relevant information from uploaded documents and generates accurate answers using AI models. Initially, the system works with English documents and questions, with plans to support multiple languages including Hindi, Urdu, French, and Chinese.

---

## Features

- **Document Upload**: Users can upload PDF documents.
- **Text Chunking**: Documents are split into smaller chunks for efficient search and retrieval.
- **Vector Database**: Stores document embeddings in Pinecone for fast similarity search.
- **AI-powered Answering**: Uses Google Gemini AI to answer questions based on relevant document context.
- **Language Detection**: Detects the language of user queries and supports translation if needed.
- **Session Management**: Each document upload creates a session for tracking queries and responses.

---

## Tech Stack

- **Backend**: Node.js, Express
- **Database**: MongoDB (for sessions), Pinecone (vector store for document embeddings)
- **AI & NLP**: 
  - fastText (language detection)
  - OpenAI / Google Gemini (answer generation)
  - Optional: LibreTranslate for translations
- **File Parsing**: `pdf-parse` (for extracting text from PDFs)
- **Utilities**: `async-handler`, `CustomError` for error handling

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/RAG-Translate.git
cd RAG-Translate

2.Install dependencies:

npm install


3.Configure environment variables (.env):

MONGO_URI=your_mongodb_connection_string
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_ENVIRONMENT=your_pinecone_env
GOOGLE_APPLICATION_CREDENTIALS=path_to_google_service_account_json
PORT=5000

Upload a Document

POST /api/upload

Body: multipart/form-data

files: PDF document(s)

Response:

{
  "success": true,
  "message": "Document inserted successfully"
}

Ask a Question

GET /api/query?id=<session_id>&question=<your_question>

Response:

{
  "success": true,
  "message": "query resolved",
  "answer": "AI-generated answer based on document context"
}

Folder Structure
RAG-Translate/
├─ backend/
│  ├─ controllers/
│  ├─ models/
│  ├─ routes/
│  ├─ utils/
│  └─ index.js
├─ frontend/ (optional)
├─ .env
├─ package.json
└─ README.md

