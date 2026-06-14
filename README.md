# VectorShift Frontend Technical Assessment

A full-stack visual pipeline builder application built with **React**, **React Flow**, and **FastAPI**. This project implements a node-based editor for designing AI workflows, complete with dynamic text nodes, custom node types, and a backend service for structural graph analysis (DAG detection).

![Pipeline Builder Demo](https://i.imgur.com/Wbq1FDe.png) *(Note: Replace with actual screenshot path if needed)*

## ✨ Features

*   **Custom Node Abstraction:** A reusable, DRY `BaseNode` component that powers 9 distinct node types.
*   **Modern Glassmorphism UI:** A sleek, dark-themed interface built from scratch using raw CSS. Features include blur effects, animated gradient buttons, interactive hover states, and smooth edge connections.
*   **Dynamic Text Node Logic:** The `Text` node parses `{{ variable }}` syntax in real-time as you type, automatically generating dynamic input handles on the canvas and resizing itself to fit content.
*   **9 Node Types:** 
    *   `Input`, `Output`, `LLM`, `Text` (Original)
    *   `Math`, `Timer`, `API`, `Filter`, `Note` (New Custom Nodes)
*   **Pipeline Analysis Backend:** A FastAPI backend that accepts the frontend graph via POST request, calculates node/edge counts, and uses Kahn's algorithm for Topological Sorting to verify if the pipeline is a valid Directed Acyclic Graph (DAG).
*   **Result Modal:** A custom-styled overlay that displays the backend analysis results gracefully.

## 🛠️ Technology Stack

*   **Frontend:** React 18, React Flow (for canvas/graph logic), Zustand (state management), Vanilla CSS.
*   **Backend:** Python 3.8+, FastAPI, Uvicorn.

## 🚀 Getting Started

You will need to run both the backend and frontend servers simultaneously.

### 1. Backend Setup

The backend runs on `localhost:8000`.

```bash
cd backend
pip install fastapi uvicorn
uvicorn main:app --reload
```

### 2. Frontend Setup

The frontend runs on `localhost:3000`.

```bash
cd frontend
npm install
npm start
```

## 🧩 Usage Guide

1.  **Drag and Drop:** Drag any of the 9 node chips from the top toolbar onto the main canvas.
2.  **Connect:** Click and drag from a right-side dot (source) on one node to a left-side dot (target) on another to draw a connection.
3.  **Test Dynamic Variables:** Drag a `Text` node and type `Hello {{ name }}`. Watch as a new input handle labeled "name" automatically appears on the left!
4.  **Submit Pipeline:** Click the "▶ Submit Pipeline" button at the bottom.
5.  **View Analysis:** The backend will analyze your pipeline. If you have any circular loops (e.g., A -> B -> A), it will report `Is DAG: ❌ No`. If the data flows cleanly forward, it will report `✅ Yes`.

## 📂 Project Structure

```text
├── backend/
│   └── main.py              # FastAPI server & DAG analysis logic
├── frontend/
│   ├── public/              # HTML entry point
│   ├── src/
│   │   ├── nodes/           # Node components (BaseNode + 9 types)
│   │   ├── App.js           # Main App component
│   │   ├── index.css        # Global CSS & Glassmorphism theme
│   │   ├── store.js         # Zustand state management
│   │   ├── submit.js        # Submit button and API integration
│   │   ├── toolbar.js       # Draggable node toolbar
│   │   └── ui.js            # React Flow canvas wrapper
│   └── package.json
└── README.md
```

## 👤 Author
Developed by Yoshith.
