# Agentic AI with JavaScript 🤖

My learning journey into Agentic AI using JavaScript and Node.js. This repository contains practical implementations, experiments, and projects as I explore Large Language Models (LLMs) and AI application development.

## 📚 Topics Covered

- AI Fundamentals
- Context and Context Window
- Tokens and Tokenization
- LLM (Large Language Models)
- AI Integration using JavaScript
- Google Gemini API Integration
- LangChain with Node.js
- Chat Model Invocation
- System and Human Messages
- Temperature and Max Output Tokens

## 🛠️ Technologies Used

- JavaScript (ES Modules)
- Node.js
- Express.js
- Google Gemini API
- LangChain
- dotenv

## 🚀 Project: Simple AI Chatbot

Built a simple AI chatbot using Node.js, Express.js, Google Gemini, and LangChain.

### Features

- Gemini API integration
- LangChain chat model integration
- System message configuration
- Human prompt handling
- Configurable temperature
- Maximum output token configuration
- REST API endpoint for chatbot responses
- Error handling

### API Endpoint

**POST** `/chat`

Request Body:

```json
{
  "prompt": "What is Artificial Intelligence?"
}
```

Response:

```json
{
  "response": "Artificial Intelligence is..."
}
```

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/thejunaidahmed/agentic-ai.git
```

2. Navigate to the project folder:

```bash
cd agentic-ai/level1
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file:

```env
GOOGLE_API_KEY=your_gemini_api_key
PORT=3000
```

5. Start the server:

```bash
node index.js
```

Server runs at:

`http://localhost:3000`

## 📁 Repository Structure

```text
agentic-ai/
└── level1/
    ├── index.js
    ├── package.json
    └── .env.example
```

## 🎯 Learning Goals

- Build AI-powered applications using JavaScript.
- Understand LLMs and their working principles.
- Learn LangChain and LangGraph.
- Explore RAG and Vector Databases.
- Understand Model Context Protocol (MCP).
- Integrate AI capabilities into MERN stack applications.

## 👨‍💻 Author

**Junaid Ahmed**

Software Engineering Student | MERN Stack Developer | Learning Agentic AI

GitHub: [@thejunaidahmed](https://github.com/thejunaidahmed)

---

⭐ This repository documents my continuous learning and hands-on journey into Agentic AI development.
