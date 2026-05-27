# 🏸 Coach Rajan: AI Badminton Coach

A sleek, premium React chat interface featuring **Coach Rajan**, an elite virtual badminton coach. Designed with a custom system prompt and a polished dark-mode UI, this application provides players with tactical, technical, and mental badminton advice using Anthropic's Claude API.

## 📖 Overview

This project is a single-file React component (`BadmintonCoach.jsx`) that renders a complete, responsive chat interface. It goes beyond a standard AI wrapper by heavily engineering the AI's persona: Coach Rajan is strict but warm, offering 25 years of coaching experience, direct feedback, and genuine empathy for players struggling with their game.

## ✨ Key Features

* **Distinct AI Persona:** Powered by a highly detailed system prompt ensuring the AI acts as a seasoned, tough-but-fair badminton coach (never breaking character).
* **Premium Dark UI:** A refined `#0a0a0f` background with gold/bronze (`#c8a96e`) accents, matching the aesthetic of elite sports coaching.
* **Smooth Animations:** Custom CSS keyframe animations for typing indicators, pulse effects on the avatar, and sliding message transitions.
* **Quick Start Suggestions:** Pre-populated buttons with common badminton struggles (e.g., "I lost my match today...", "How do I improve my backhand clear?") to minimize user friction.
* **Auto-Scrolling:** Automatically smoothly scrolls to the latest message as the conversation progresses.

## 🛠️ Tech Stack

| Technology | Usage in Project |
| :--- | :--- |
| **React** | Core framework (`useState`, `useRef`, `useEffect`) |
| **CSS (Inline)** | Styling, responsive layout, and `@keyframes` animations |
| **Anthropic API** | Backend LLM powering Coach Rajan's responses |

## 🚀 Getting Started

### Prerequisites

To use this component in your project, you will need:
* A working React environment (Create React App, Vite, Next.js, etc.)
* An **Anthropic API Key**

### Installation

1.  **Copy the Component:**
    Save the provided code into a file named `BadmintonCoach.jsx` (or `.tsx` if you adapt it for TypeScript) in your components directory.

2.  **Import and Render:**
    Import the component into your main app file and render it.
    ```jsx
    import BadmintonCoach from './components/BadmintonCoach';

    function App() {
      return (
        <div className="App">
          <BadmintonCoach />
        </div>
      );
    }

    export default App;
    ```

### ⚠️ Important Security Note regarding API Calls

Currently, the component contains a `fetch` call directly to `https://api.anthropic.com/v1/messages`. 

**Do not expose your raw API keys in the frontend code.** For production deployments, you should:
1.  Remove the direct Anthropic API call from the frontend component.
2.  Set up a lightweight backend (e.g., Node.js/Express, Next.js API route, or serverless function).
3.  Store your Anthropic API key securely in your backend `.env` file.
4.  Update the `fetch` call in `BadmintonCoach.jsx` to point to your secure backend endpoint instead.

## 🧠 The System Prompt (Persona Engineering)

The magic of this application lies in the `SYSTEM_PROMPT`. Coach Rajan is instructed to follow an **Empathy Structure** for emotionally charged moments:
1.  Acknowledge the specific feeling.
2.  Validate the feeling.
3.  Ask for the player's perspective.
4.  Give an honest assessment.
5.  End with a clear, hopeful next step.

*Feel free to fork this project and tweak the `SYSTEM_PROMPT` to create coaches for other sports like Tennis, Chess, or Basketball!*
