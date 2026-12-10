# KnowBase AI – Internal Knowledge Base Chatbot Using Vector DB

An AI-powered enterprise knowledge management system that allows employees to search and interact with internal company documents using natural language. Built using Retrieval-Augmented Generation (RAG), vector embeddings, PostgreSQL with pgvector, and Google's Gemini API.

---

## Overview

Organizations maintain thousands of internal documents, including HR policies, employee handbooks, technical documentation, project guidelines, financial policies, and product documentation.

Finding relevant information in these documents can be time-consuming.

**KnowBase AI** solves this problem by providing an intelligent conversational assistant that understands employee questions, retrieves relevant information from authorized company documents, and generates contextual answers with source references.

Instead of manually searching through hundreds of documents, employees can simply ask questions such as:

- How many paid leaves can I take in a year?
- What is the company's work-from-home policy?
- How do I configure the internal payment API?
- What is the employee reimbursement procedure?
- What are the steps involved in releasing a product?

The system retrieves relevant document sections using semantic search and generates answers using a Large Language Model (LLM).

## Key Objectives

- Simplify access to internal organizational knowledge.
- Implement semantic document search using vector embeddings.
- Provide accurate, context-aware AI-generated answers.
- Maintain document-level access control and data security.
- Support multiple departments and organizations.
- Improve information retrieval through RAG techniques.
- Provide source citations for answer verification.

---

## Architecture

The application consists of two primary workflows:

1. **Document Ingestion Pipeline:** Converts uploaded documents into searchable vector embeddings.
2. **Question Answering Pipeline:** Retrieves relevant document chunks and generates AI-powered responses.

### High-Level Architecture

```mermaid
flowchart TB
    U[Employees / Administrators]
    FE[React.js Frontend]
    API[FastAPI Backend]

    subgraph Ingestion["Document Ingestion Pipeline"]
        UP[Document Upload]
        EXT[Text Extraction]
        CH[Text Chunking]
        EMB[Embedding Generation]
        VS[(PostgreSQL + pgvector)]
        
        UP --> EXT --> CH --> EMB --> VS
    end

    subgraph Retrieval["RAG Question Answering Pipeline"]
        Q[Employee Question]
        QE[Query Embedding]
        SR[Semantic Retrieval]
        CTX[Relevant Document Context]
        LLM[Gemini LLM]
        ANS[Generated Answer + Citations]

        Q --> QE --> SR
        VS --> SR
        SR --> CTX --> LLM --> ANS
    end

    U <--> FE
    FE <--> API
    API --> UP
    API --> Q
    API <--> VS
    API <--> LLM
    ANS --> API
    API --> FE
```

### Document Ingestion Workflow

1. Administrator uploads a document.
2. Backend validates the file and stores it.
3. PyMuPDF extracts text from PDF documents.
4. Extracted text is divided into smaller chunks.
5. Gemini Embedding generates vector representations.
6. Vectors, document metadata, and chunk information are stored in PostgreSQL using pgvector.
7. Documents become available for semantic search according to their access permissions.

### Question Answering Workflow

1. Employee submits a natural-language question.
2. Backend authenticates the employee and checks permissions.
3. The embedding model converts the question into a vector.
4. pgvector performs similarity search against authorized document chunks.
5. The most relevant chunks are retrieved.
6. Retrieved context and the employee's question are sent to Gemini.
7. Gemini generates a context-aware answer.
8. The backend returns the answer with source document references.
9. Conversation history is stored for future reference.

---

## Core Technologies

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Python, FastAPI |
| LLM | Google Gemini API |
| Embedding Model | Gemini Embedding |
| Vector Database | PostgreSQL + pgvector |
| AI Framework | LangChain |
| Document Extraction | PyMuPDF |
| Authentication | JWT |
| Database | PostgreSQL |
| File Storage | AWS S3 (planned) |
| Background Processing | Celery + Redis (planned) |
| Containerization | Docker |
| Deployment | AWS / Render |

---

## Features

### 1. Authentication and Authorization
- Secure employee and administrator authentication.
- JWT-based authentication.
- Role-Based Access Control (RBAC).
- Organization-level user management.
- Department-based access permissions.

### 2. Employee Management
- Create and manage employee accounts.
- Update employee information.
- Assign employees to departments.
- Manage user roles.
- Activate and deactivate accounts.

### 3. Document Management
- Upload internal company documents.
- Support PDF document processing.
- Organize documents by department and category.
- View document information and processing status.
- Update and delete documents.
- Reprocess documents when necessary.
- Manage document versions.

### 4. Document Processing
- Extract text from PDF files using PyMuPDF.
- Split documents into smaller text chunks.
- Generate vector embeddings.
- Store embeddings in PostgreSQL using pgvector.
- Maintain document and page-level metadata.

### 5. Semantic Search
- Search documents based on meaning rather than exact keywords.
- Retrieve relevant document chunks using vector similarity.
- Support metadata-based filtering.
- Retrieve information from large document collections.

### 6. AI-Powered Chatbot
- Natural-language question answering.
- Context-aware responses.
- RAG-based answer generation.
- Conversation history.
- Follow-up questions.
- Source document references.
- Responses based on retrieved company knowledge.

### 7. Document-Level Access Control
- Restrict access to confidential documents.
- Department-based document permissions.
- Role-based document access.
- Filter unauthorized documents before passing context to the LLM.
- Organization-level data isolation.

### 8. Feedback and Analytics
- Collect employee feedback.
- Track chatbot usage.
- Monitor frequently asked questions.
- Identify unanswered questions.
- Display document usage statistics.
- Evaluate retrieval and answer quality.

---

## Understanding the RAG Pipeline

This project uses Retrieval-Augmented Generation (RAG) to generate answers grounded in internal company documents.

### What is RAG?

RAG combines two major operations:

- **Retrieval:** Finds relevant information from an external knowledge source.
- **Generation:** Uses an LLM to generate an answer based on the retrieved information.

### Example

**Stored Document:**

"Full-time employees are eligible for 20 annual paid leaves."

**Employee Question:**

"How many holidays can I take in a year?"

**Processing:**

1. Generate an embedding for the employee's question.
2. Perform vector similarity search.
3. Retrieve the relevant leave policy.
4. Pass the retrieved context to Gemini.
5. Generate an answer using the retrieved information.

**Generated Response:**

"According to the company's HR policy, full-time employees are eligible for 20 annual paid leaves."

**Source Reference:**

`Employee_Leave_Policy.pdf` – Page 12.

### Important AI Concepts

| Concept | Description |
|---|---|
| Embeddings | Convert text into numerical vectors representing semantic information. |
| Vector Database | Stores and searches vector representations. |
| Semantic Search | Retrieves information based on meaning. |
| Cosine Similarity | Measures similarity between vectors. |
| Chunking | Divides large documents into smaller sections. |
| RAG | Combines document retrieval with LLM-based generation. |
| LLM | Generates natural-language responses using retrieved context. |

---

## Database Design

The application uses PostgreSQL for relational data and pgvector for vector storage and similarity search.

### Main Database Tables

| Table | Purpose |
|---|---|
| organizations | Stores organization information. |
| departments | Stores department information. |
| users | Stores employee and administrator accounts. |
| roles | Defines application roles. |
| documents | Stores uploaded document metadata. |
| document_chunks | Stores extracted text chunks and embeddings. |
| document_permissions | Manages document access permissions. |
| conversations | Stores chatbot conversations. |
| messages | Stores employee questions and AI responses. |
| message_sources | Stores source references associated with answers. |
| feedback | Stores employee feedback and ratings. |

### Important Relationships

- One organization can have multiple departments.
- One organization can have multiple employees.
- One department can have multiple employees.
- One document can contain multiple document chunks.
- One user can have multiple conversations.
- One conversation can contain multiple messages.
- One AI response can reference multiple document chunks.
- Documents can have multiple access permissions.

---

## API Modules

The backend exposes RESTful APIs using FastAPI.

| Module | Example Endpoint | Method |
|---|---|---|
| Authentication | `/api/auth/register` | POST |
| Authentication | `/api/auth/login` | POST |
| Authentication | `/api/auth/me` | GET |
| Users | `/api/users` | GET |
| Users | `/api/users` | POST |
| Documents | `/api/documents/upload` | POST |
| Documents | `/api/documents` | GET |
| Documents | `/api/documents/{id}` | DELETE |
| Permissions | `/api/documents/{id}/permissions` | GET / POST |
| Chatbot | `/api/chat/ask` | POST |
| Conversations | `/api/conversations` | GET |
| Feedback | `/api/feedback` | POST |
| Analytics | `/api/admin/analytics` | GET |

*These endpoints describe the planned API structure and may change during implementation.*

---

## Project Structure

Proposed repository structure:

```text
KnowBase-AI/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── services/
│       ├── hooks/
│       ├── context/
│       └── assets/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── routes/
│   │   │
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   └── security.py
│   │   │
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   │   ├── document_service.py
│   │   │   ├── embedding_service.py
│   │   │   ├── retrieval_service.py
│   │   │   └── rag_service.py
│   │   │
│   │   ├── repositories/
│   │   ├── database/
│   │   ├── workers/
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── .env.example
│
├── storage/
│   └── documents/
│
├── tests/
│   ├── api/
│   ├── services/
│   └── rag/
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Python 3.11+
- Node.js and npm
- PostgreSQL with pgvector extension
- Git
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/malaviyaparth/KnowBase-AI.git

cd KnowBase-AI
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the environment.

**Windows:**

```bash
venv\Scripts\activate
```

**Linux / macOS:**

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. PostgreSQL Setup

Install PostgreSQL and enable the pgvector extension.

Execute:

```sql
CREATE DATABASE knowbase_ai;
```

Connect to the database and execute:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

### 4. Environment Configuration

Create a `.env` file inside the backend directory.

Example configuration:

```env
# Application
APP_NAME=KnowBase AI
APP_ENV=development
DEBUG=True

# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/knowbase_ai

# Gemini API
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model
EMBEDDING_MODEL=your_supported_gemini_embedding_model

# JWT Authentication
JWT_SECRET_KEY=your_secret_key
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60

# File Storage
STORAGE_TYPE=local
UPLOAD_DIRECTORY=storage/documents
```

Use the actual model identifiers supported by your selected Google API configuration.

**Important:** Never commit `.env` files, API keys, database passwords, or JWT secrets to GitHub.

### 5. Run the Backend

```bash
uvicorn app.main:app --reload
```

Backend:

```text
http://localhost:8000
```

Interactive API documentation:

```text
http://localhost:8000/docs
```

### 6. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the frontend using the local URL displayed in the terminal.

---

## Security Considerations

Security is particularly important because this application handles confidential organizational documents.

The system should implement:

- Password hashing instead of storing plain-text passwords.
- JWT-based authentication.
- Role-Based Access Control.
- Organization-level data isolation.
- Department and document-level permissions.
- Backend-side authorization checks.
- Permission-filtered vector retrieval.
- Secure API key and environment variable management.
- File type and upload size validation.
- Protection against unauthorized document access.
- Secure document storage.

**Important:** Unauthorized document chunks must be excluded during retrieval, before the context is sent to the LLM.

---

## Future Enhancements

The following features can be added to extend the system:

1. **Hybrid Search:** Combine vector similarity search with keyword-based search.
2. **Reranking:** Improve retrieval quality by reranking retrieved document chunks.
3. **Multimodal RAG:** Understand tables, diagrams, images, and scanned documents.
4. **OCR Integration:** Extract text from scanned PDFs.
5. **Voice Assistant:** Allow employees to ask questions using voice.
6. **Knowledge Graph:** Connect related documents, employees, departments, projects, and products.
7. **Advanced Analytics:** Evaluate retrieval accuracy, answer quality, and system performance.
8. **Document Versioning:** Maintain document history and automatically update embeddings when documents change.
9. **Background Processing:** Process large documents asynchronously using Celery and Redis.
10. **Multi-Organization Support:** Allow multiple organizations to use the platform with isolated knowledge bases.
11. **Enterprise Integrations:** Integrate with internal company applications and document repositories.
12. **Scalable Deployment:** Introduce advanced deployment and monitoring using cloud infrastructure.

---

## Learning Outcomes

This project provides practical experience in:

- Artificial Intelligence and Generative AI.
- Large Language Models and Prompt Engineering.
- Retrieval-Augmented Generation (RAG).
- Vector Databases and Semantic Search.
- Embedding Models and Similarity Search.
- Python Backend Development.
- REST API Development.
- Database Design and Optimization.
- Authentication and Authorization.
- Multi-Tenant Application Architecture.
- Cloud Computing and Docker.
- System Design and Scalable Application Development.

---

## References and Documentation

- [Google Gemini API Documentation](https://ai.google.dev/gemini-api/docs)
- [Google Gemini Embeddings](https://ai.google.dev/gemini-api/docs/embeddings)
- [LangChain Documentation](https://docs.langchain.com/)
- [pgvector GitHub Repository](https://github.com/pgvector/pgvector)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [PyMuPDF Documentation](https://pymupdf.readthedocs.io/)

---

## License

This project is developed for educational and portfolio purposes.

A license can be added to the repository when the project's distribution terms are finalized.

---

**KnowBase AI – Making Organizational Knowledge Accessible Through Artificial Intelligence.**
