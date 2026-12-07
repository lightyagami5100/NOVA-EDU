# Nova Edu (Neural Campus OS): System Architecture & Educational Specifications
**Version:** 3.0.0 (Gold Academic Release)
**Date:** February 2026
**Target Audience:** Core Maintainers, Systems Architects, School Leadership, FBISE Administrators

---

## 1. Executive Summary
**Nova Edu (Neural Campus OS)** is an institutional-grade, offline-first Educational AI Operating System tailored specifically for the Pakistani school ecosystem, the Federal Board of Intermediate and Secondary Education (**FBISE**), and secondary/higher-secondary schools (SSC Grades 9-10 & HSSC Grades 11-12).

Architected for **zero-trust, zero-recurring-cost school environments**, Nova Edu runs locally on school computer lab PCs or local intranet servers via **Ollama**. It eliminates monthly cloud API expenses while ensuring complete privacy of student data, examination questions, and school records.

### Core Institutional Workspaces:
1. 🎓 **Student Studio (طالبِ علم پورٹل)**: SLO-based self-assessment arena (30% Knowledge, 50% Understanding, 20% Application), Socratic conceptual tutor, formula vault, past board paper review.
2. 👨‍🏫 **Teacher Cockpit (اساتذہ پورٹل)**: FBISE Table of Specifications (TOS) exam paper generator with printable A4 layout & confidential answer keys, 45-minute national curriculum lesson planner, rubric grading assistant.
3. 🏫 **Admin Command Center (انتظامیہ پورٹل)**: 32-week syllabus pacing tracker, academic risk early warning heatmap, bilingual English/Urdu notice and circular drafter, zero-internet computer lab deployment manager.
4. 💬 **Nova Neural Core (Chat)**: Conversational assistant with educational personas (Socratic Tutor, FBISE Senior Examiner, Lesson Architect, Principal Counselor), LaTeX math rendering, code sandbox.
5. 💰 **Campus Fee & Budget Hub**: Institutional student tuition fee collection, lab reagents & equipment budgets, audited net surplus.

---

## 2. Core Architecture

### 2.1 Workspace Hierarchy
The application utilizes a central `HomeContext` and multi-role workspace router:

```mermaid
graph TD
    Root[App Entry (_app.tsx)] --> Head[Font & Meta Injection]
    Root --> Provider[HomeContext.Provider]
    Provider --> CampusNav[CampusNavbar: Workspace Switcher]
    
    CampusNav --> Router{State: activeWorkspace}
    Router -->|student| Student[Student Studio: SLO Arena & Formula Vault]
    Router -->|teacher| Teacher[Teacher Cockpit: Exam Generator & Lesson Planner]
    Router -->|admin| Admin[Admin Command: Syllabus Tracker & Circular Drafter]
    Router -->|chat| Chat[Neural Chat: Socratic & Examiner AI]
    Router -->|finance| Finance[Campus Fee & Budget Hub]
```


### 2.2 Directory Structure
The codebase uses a domain-driven structure within the Next.js layouts:

```bash
/
├── components/
│   ├── Chat/           # Chat logic, Input bar, Message rendering
│   ├── Chatbar/        # Sidebar logic, Settings, Import/Export
│   ├── Settings/       # Financial Dashboard & Dialogs
│   └── Mobile/         # Mobile-specific Navbar
├── hooks/
│   ├── useCreateReducer.ts # Generic reducer hook for type-safe dispatch
│   └── useFetch.ts         # Wrapper around browser Fetch API
├── pages/
│   ├── api/            # Server-side proxies (optional, mostly client-side)
│   └── _document.tsx   # Server-side rendering entry point (Fonts/Meta)
├── services/
│   └── useApiService.ts # REST bridge to Ollama
├── types/              # TypeScript Definitions (Crucial)
│   ├── chat.ts         # Message, Conversation, ChatBody
│   └── finance.ts      # Transaction interfaces
├── utils/              # Pure functions (Storage, CSV parsing)
└── tailwind.config.js  # Theme configuration ("Deep Space")
```

## 3. Algorithmic Specifications

### 2.1 Chat History Sanitization & Normalization
Incoming conversational data (whether from `localStorage` or Import) undergoes a strict normalization stage to ensure Type Safety across version upgrades.

**Algorithm: `cleanConversationHistory`**
*   **Source**: `utils/app/clean.ts`
*   **Complexity**: `O(n)` where `n` is the number of conversations.
*   **Logic**:
    1.  **Validator**: Checks `Array.isArray(history)`. returns `[]` on failure.
    2.  **Reducer Loop**: Iterates through every conversation object.
    3.  **Schema Injection**: If fields like `model`, `prompt`, `temperature`, or `folderId` are missing (due to a v1/v2 schema), default constants are injected dynamically.
        *   `model` -> defaults to `OllamaModels[OllamaModelID.DEFAULTMODEL]`
        *   `temperature` -> defaults to `1`
    4.  **Error Partitioning**: Malformed objects trigger a `catch` block and are excluded from the accumulator, preventing app crashes.

### 2.2 Data Serialization & Export Protocol
Nova supports a versioned export system to maintain backward compatibility while evolving its schema.

**Algorithm: `exportData` -> `Blob` Generation**
*   **Source**: `utils/app/importExport.ts`
*   **Protocol**:
    1.  **Aggregation**: Synchronously pulls `history`, `folders`, `prompts`, `financialData`, and `settings` from `localStorage`.
    2.  **Version Tagging**: Injects `version: 5` into the payload.
    3.  **Blob Construction**: 
        ```typescript
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        ```
    4.  **Ephemeral Link**: Creates a DOM `<a>` tag, programmatically clicks it, and immediately calls `URL.revokeObjectURL(url)` to prevent memory leaks.

### 2.3 The "Bridge" Loop (Chat Stream Handling)
The real-time streaming response is handled via a `ReadableStream` loop in `Chat.tsx`.

**Algorithm: `handleSend` Stream Decoder**
1.  **Transport**: `fetch` POST to `/api/chat`.
2.  **Stream Instantiation**: `const reader = response.body.getReader()`.
3.  **Chunk Decoding**:
    *   **Loop**: `while (!done)`
    *   **Decode**: `decoder.decode(value)` converts `Uint8Array` to string.
    *   **State Update (First Chunk)**: Appends a NEW message to the conversation with `role: 'assistant'`.
    *   **State Update (Subsequent Chunks)**: Mutates the *last* message in the array by appending text. This minimizes React reconciler thrashing compared to creating new array references for every character.
4.  **Abort Signal**: Managed via `AbortController`. If `stopConversationRef` is triggered, `controller.abort()` is fired, breaking the loop immediately.

---

## 4. Frontend Architecture & Optimization

### 3.1 React Optimization Pattern
Nova uses aggressive memoization to maintain 60 FPS animations during text streaming.

*   **`MemoizedChatMessage`**: The chat message list uses `React.memo` to prevent re-rendering of previous messages when a new token arrives. Only the active (streaming) message re-renders.
*   **`useCallback` Dependency Trees**: Critical functions like `handleSend` and `buildPromptFromMessages` are memorized to prevent `ChatInput` from re-rendering unnecessarily.
*   **Virtual Scroll / Intersection Observer**:
    *   **Location**: `Chat.tsx` -> `useEffect`
    *   **Logic**: An `IntersectionObserver` watches the `messagesEndRef` div.
        *   `isIntersecting=true` -> Autos-crolling is ENABLED.
        *   `isIntersecting=false` -> User has scrolled up; Auto-scrolling is LOCKED/DISABLED (`autoScrollLocked`).

### 3.2 The "Flux-like" Reducer Pattern
Instead of heavy Redux boilerplate, Nova uses a custom `useCreateReducer` hook for type-safe, lightweight state management.

```typescript
// hooks/useCreateReducer.ts
export const useCreateReducer = <T>({ initialState }: { initialState: T }) => {
  const reducer = (state: T, action: Action) => {
    // Dynamic field update pattern
    if (!action.type) return { ...state, [action.field]: action.value };
    //...
  };
  // ...
};
```
This allows atomic updates (`dispatch({ field: 'loading', value: true })`) without the overhead of creating action creators for every single state property.

---

## 5. Systems Integration (Host Layer)

### 4.1 USB Portability Implementation
The "Plug-and-Play" capability is essentially an environment virtualization layer implemented in Batch Scripting.

**Technique: Environment Injection**
*   **Script**: `usb_run.bat`
*   **Mechanism**:
    1.  **Path Resolution**: `%~dp0` resolves to the drive letter of the USB stick (e.g., `E:\Nova\`).
    2.  **Path Prepending**: `set "PATH=%USB_ROOT%tools\node;...;%PATH%"`
    3.  **Effect**: When the app calls `node` or `ollama`, Windows checks the prepended USB paths *first*. This effectively "hides" any installed versions of Node/Ollama on the host machine, ensuring the app runs in a "clean room" environment.

### 4.2 Financial Dashboard Integration
Promoted from a plugin to a Core Module in v1.1.
*   **Context**: `FinancialDashboard.tsx` is no longer a modal but a sibling to `Chat.tsx` in the rendering tree, controlled by `homeState.showDashboard`.
*   **Data Persistence**: Uses a separate `localStorage` key (`financialData`) to avoid polluting the `conversationHistory` schema, ensuring modularity.

---

## 6. Security & Constraints

### 5.1 Sandbox Constraints
*   **No Database**: Zero SQL dependencies reduce attack surface and portability friction.
*   **CORS**: The Next.js API routes act as a proxy to localhost, preventing browser CORS errors when hitting the Ollama API directly, while also allowing for potential future server-side validation or key injection.

### 5.2 Privacy Assurance
*   **Telemetry**: Next.js telemetry is explicitly disabled via `.env` or build flags in the release scripts.
*   **Local-Only**: Google Fonts (`_document.tsx`) are the *only* external request. In improved security modes, these should be downloaded to `public/fonts` and served locally.

---

**End of Technical Specification 1.2.0**
