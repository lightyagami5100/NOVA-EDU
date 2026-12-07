# PROJECT NOVA: Technical Reference Manual & Developer Notebook

**Version 2.0 - Gold Master**  
**Date:** January 13, 2026

---

## 📅 Project Identification

*   **Project Name:** NOVA (Neural Online Virtual Agent)
*   **Project Type:** Local-First Generative AI & Financial Assistant
*   **Development Team:** Team NOVA
    *   **Abdul Rahman Gilani** (Lead Full-Stack Architect)
    *   **Abdul Hannan** (Interface Activation Engineer)
    *   **Hamza Maqsood** (Asset Relocation Specialist)
*   **Supervisor:** M. Ismail
*   **License:** Proprietary / Internal Research

---

## 📖 Table of Contents

1.  [Executive Summary](#1-executive-summary)
2.  [System Architecture & Frameworks](#2-system-architecture--frameworks)
3.  [Technological Stack](#3-technological-stack)
4.  [Core Algorithmic Implementations](#4-core-algorithmic-implementations)
    *   [4.1 The Streaming Neural Bridge](#41-the-streaming-neural-bridge)
    *   [4.2 State Management & Context](#42-state-management--context)
    *   [4.3 Chat History Normalization](#43-chat-history-normalization)
5.  [Portable Environment (USB Mode)](#5-portable-environment-usb-mode)
6.  [User Manual & Operational Guide](#6-user-manual--operational-guide)
7.  [Developer & Installation Guide](#7-developer--installation-guide)
8.  [Security & Privacy Protocols](#8-security--privacy-protocols)
9.  [Future Scope & Roadmap](#9-future-scope--roadmap)

---

## 1. Executive Summary

**Project Nova** represents a paradigm shift in personal AI assistants, moving away from cloud-dependent architectures towards a robust, **Local-First** design. Built to run entirely offline, Nova leverages the power of quantized Large Language Models (LLMs) via the **Ollama** engine, orchestrated by a high-performance **Next.js** frontend.

The primary objective of Project Nova is to provide a "Zero-Trust" conversational environment where sensitive financial data and personal queries never leave the user's physical machine. By bundling the runtime environment (Node.js) and the inference engine (Ollama) into a portable package, Nova achieves true "Plug-and-Play" capability on any Windows system without installation.

### Key Capabilities:
*   **Offline Inference:** Runs advanced models (Mistral, Llama 3) without internet.
*   **Financial Intelligence:** Integrated dashboard for tracking spending and assets.
*   **Portable Identity:** The entire app lives on a USB stick; unplugging it leaves no trace on the host.
*   **Adaptive UI:** A "Deep Space" aesthetic with glassmorphism and reactive animations.

---

## 2. System Architecture & Frameworks

Nova is built on a **Client-Side Rendering (CSR)** architecture with a thin Server-Side Rendering (SSR) layer provided by Next.js for initial hydration and SEO optimizations (though largely internal).

### 2.1 The "Neural" Component Tree

The application avoids deep prop drilling by utilizing a centralized `HomeContext` that acts as the application's "Spine".

```mermaid
graph TD
    Root[App Entry (_app.tsx)] --> Head[Meta & Font Injection]
    Root --> Provider[HomeContext.Provider]
    
    Provider --> Layout[Main Layout]
    Layout --> Sidebar[Sidebar (History & Folders)]
    Layout --> Main[Main Content Area]
    
    Main --> Router{State: Mode?}
    Router -->|Chat Mode| Chat[Chat Interface]
    Router -->|Finance Mode| Finance[Financial Dashboard]
    
    Chat --> Streamer[Message Streamer]
    Chat --> Input[Prompt Input]
    
    Sidebar --> Storage[LocalStorage Sync]
    Sidebar --> Export[Data Exporter]
```

### 2.2 Framework Ecosystem

1.  **Frontend Core: Next.js 14+**
    *   Chosen for its hybrid rendering capabilities and file-system based routing.
    *   Nova utilizes API Routes (`pages/api/*`) to act as a secure proxy between the browser and the local Ollama instance, bypassing browser CORS restrictions.

2.  **Language: TypeScript**
    *   Strict typing ensures reliability across the large codebase.
    *   Custom interfaces (`types/chat.ts`, `types/ollama.ts`) define the data shape for "Conversations", "Messages", and "Models".

3.  **Styling: Tailwind CSS**
    *   A utility-first framework enabling rapid UI development.
    *   Nova employs a custom Tailwind configuration (`tailwind.config.js`) to define its "Crimson Vortex" and "Deep Space" color palettes.

4.  **Inference Engine: Ollama**
    *   The "Brain" of Nova. It manages the loading and execution of GGUF model files.
    *   Exposes a REST API on port 11434, which Nova communicates with.

---

## 3. Technological Stack

| Category | Technology | Version Used | Purpose |
| :--- | :--- | :--- | :--- |
| **Runtime** | Node.js | v20 LTS | JavaScript Execution Environment |
| **Framework** | Next.js | v14.0 | React Application Framework |
| **UI Library** | React | v18.2 | Component-based View Layer |
| **Language** | TypeScript | v5.0 | Static Analysis & Type Safety |
| **Styling** | Tailwind CSS | v3.3 | Responsive & Thematic Styling |
| **AI Engine** | Ollama | v0.1.28 | LLM Inference Runner |
| **State** | React Context | Native | Global State Management |
| **Storage** | LocalStorage | Browser API | Persistence of Chat History |
| **Icons** | Tabler Icons | v2.0 | Vector Iconography |

---

## 4. Core Algorithmic Implementations

This section details the specific code logic that allows Nova to function.

### 4.1 The Streaming Neural Bridge

One of Nova's most complex features is real-time text streaming. Unlike standard HTTP requests that wait for the full response, Nova opens a readable stream to render tokens as they are generated.

**File:** `components/Chat/Chat.tsx`

**The `handleSend` Algorithm:**
1.  **Optimistic UI Update:** Immediately appends the user's message to the UI.
2.  **Context Construction:** Builds a "Prompt" string from the last 24 messages to maintain conversation context.
3.  **Stream Initialization:** Opens a `fetch` request to the API.
4.  **Decoder Loop:** Utilizes `TextDecoder` to parse binary chunks into text.

**Code Excerpt (Stream Reader Logic):**

```typescript
// From components/Chat/Chat.tsx

const reader = data.getReader();
const decoder = new TextDecoder();
let done = false;
let isFirst = true;
let text = '';

while (!done) {
  // Check for User Abort (Stop Button)
  if (stopConversationRef.current === true) {
    controller.abort();
    break;
  }

  // Read Chunk
  const { value, done: doneReading } = await reader.read();
  done = doneReading;
  const chunkValue = decoder.decode(value);
  text += chunkValue;

  if (isFirst) {
    // On first byte, create the Assistant Message placeholder
    isFirst = false;
    const updatedMessages = [
      ...updatedConversation.messages,
      { role: 'assistant', content: chunkValue },
    ];
    // update state...
  } else {
    // On subsequent bytes, UPDATE the last message (don't create new ones)
    // This reduces React Render Cycles
    const updatedMessages = updatedConversation.messages.map((message, index) => {
      if (index === lastIndex) {
        return { ...message, content: text };
      }
      return message;
    });
    // update state...
  }
}
```

### 4.2 State Management & Context

Nova manages complex state (Loading, Streaming, Model Selection, Chat History) without Redux, using a custom `useCreateReducer` hook. This mimics the Flux pattern but properly typed for TypeScript.

**File:** `pages/api/home/home.context.tsx` & `home.state.tsx`

**Structure:**
*   `HomeInitialState`: Defines the default empty state.
*   `HomeContext`: content provider that wraps `<Component {...pageProps} />` in `_app.tsx`.
*   `dispatch`: A universal function taking `{ field: string, value: any }` to update any part of the state tree.

### 4.3 Chat History Normalization

To ensure data integrity when importing/exporting or upgrading versions, Nova employs a sanitizer.

**Algorithm:**
1.  Check for legacy fields (e.g., V1 prompt structures).
2.  Inject default settings (Temperature: 1, System Prompt: Default).
3.  Prune invalid null messages.

---

## 5. Portable Environment (USB Mode)

A defining feature of Nova is its ability to run from a USB drive. This is achieved through **Environment Masquerading**.

**The `usb_run.bat` Script:**
This Windows Batch script creates a temporary "virtual" environment where the USB drive acts as the system root for Node.js and Ollama.

**Script Logic Analysis:**

```batch
@echo off
:: 1. Dynamic Path Resolution
:: %~dp0 gets the absolute path where the script is running (e.g., F:\Nova\)
set "USB_ROOT=%~dp0"

:: 2. Driver Mapping
set "NODE_PATH=%USB_ROOT%tools\node"
set "OLLAMA_PATH=%USB_ROOT%tools\ollama"

:: 3. Path Injection (The "Trick")
:: We prepend the USB paths to the SYSTEM PATH.
:: Windows will now look in F:\Nova\tools\node BEFORE C:\Program Files\Node
set "PATH=%NODE_PATH%;%OLLAMA_PATH%;%PATH%"

:: 4. Background Service Launch
start /B ollama serve >nul 2>&1

:: 5. Browser Autolaunch & App Start
start "" "http://localhost:3000"
cd chatbot-ollama
call npm run dev
```

**Technical Explanation:**
This technique isolates Nova's dependencies. It does not touch the Windows Registry or System Environment Variables permanently. Once the CMD window closes, the temporary PATH variable is destroyed, leaving the host machine clean.

---

## 6. User Manual & Operational Guide

### 6.1 Getting Started
1.  **Launch:** Double-click `LAUNCH_NOVA.bat` (Desktop) or `usb_run.bat` (USB).
2.  **Interface:** The browser will open to the Nova Interface.
3.  **Model Selection:** In the top-left or center screen, ensure a model (e.g., `mistral`) is selected. If it says "Select a model", click the dropdown.

### 6.2 Using the Chat Interface
*   **Input:** Type your query in the bottom text bar.
*   **Send:** Press Enter or click the "Paper Airplane" icon.
*   **Stop:** If the AI is rambling, click the "Pause/Stop" icon to cut the stream.
*   **Regenerate:** If the answer was poor, click the "Refresh" cycle icon to try again.

### 6.3 Managing Conversations
*   **New Chat:** Click the `+` icon in the top-left sidebar.
*   **Folders:** You can drag and drop chats into folders for organization (e.g., "Work", "Personal").
*   **Renaming:** Click the "Pencil" icon next to a chat title to rename it.

### 6.4 Knowledge & Attachments
Nova allows context injection. While it doesn't "read" files like a native OS, you can paste large blocks of text. The context window (approx 4096 tokens) allows for summarizing articles or checking code snippets.

---

## 7. Developer & Installation Guide

This section is for Team Nova members maintaining the codebase.

### 7.1 Prerequisites
*   Node.js 18+
*   Git
*   Visual Studio Code

### 7.2 Installation Steps (Source Code)
1.  Clone the repository:
    ```bash
    git clone https://github.com/TeamNova/finchatbot.git
    ```
2.  Navigate to the directory:
    ```bash
    cd finchatbot/chatbot-ollama
    ```
3.  Install Dependencies:
    ```bash
    npm install
    ```
4.  Run Development Server:
    ```bash
    npm run dev
    ```

### 7.3 Adding New Models
To add a new AI model to Nova:
1.  Open a terminal.
2.  Run `ollama pull <model_name>` (e.g., `ollama pull llama3`).
3.  Refresh the Nova web page. The `useApiService` hook will query the local Ollama instance and automatically populate the dropdown list.

---

## 8. Security & Privacy Protocols

**Nova is engineered for privacy.**

1.  **Local Loopback Only:** The API server explicitly binds to `localhost` (127.0.0.1). It accepts no external connections from the internet.
2.  **Data Persistence:** All "Long Term Memory" (Chat History) is stored in the browser's `localStorage`. Clearing your browser cache creates a fresh instance.
3.  **No Telemetry:** Nova strips all "Call Home" features found in standard web frameworks. No usage data, errors, or queries are sent to Team Nova or any third party.

---

## 9. Future Scope & Roadmap

Team Nova has outlined the following trajectory for Version 3.0:

1.  **RAG (Retrieval Augmented Generation):** Implementing a vector database to allow Nova to "read" PDF and Word documents permanently.
2.  **Voice I/O:** Adding WebSpeech API integration for verbal communication.
3.  **Vision Capabilities:** Integrating `llava` models to allow Nova to see and analyze images uploaded by the user.
4.  **Autonomous Agents:** Allowing Nova to execute terminal commands (with permission) to automate file management tasks.

---

*Verified by M. Ismail (Supervisor)*  
*Developed by Team NOVA*
