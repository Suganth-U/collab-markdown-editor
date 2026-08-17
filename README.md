# CollabDocs - Collaborative Markdown Editor

A real-time collaborative markdown editor with a Notion-style interface, built using React, TipTap, Yjs, and Hocuspocus.

## ✨ Features

- **Real-Time Collaboration**: Multiple users can edit the same document simultaneously with conflict resolution powered by Yjs.
- **Multiplayer Cursors**: See where other users are currently editing in real-time, complete with color-coded name tags.
- **Rich Text / Markdown Support**: Formatting options include Bold, Italic, Strikethrough, Headings (H1, H2), Bullet/Ordered Lists, Blockquotes, and Code blocks.
- **Notion-Style UI**: A clean, minimalistic, and focused workspace for an excellent writing experience.
- **Connection Status**: Real-time indicator showing WebSocket connection status (Live/Offline).

## 🛠️ Tech Stack

### Frontend (`/client`)
- **React** & **Vite**: Fast, modern frontend framework and build tool.
- **TipTap**: A headless, framework-agnostic rich-text editor based on ProseMirror.
- **Yjs** & **y-websocket**: CRDT (Conflict-free Replicated Data Type) framework for peer-to-peer shared editing.
- **Lucide React**: Beautiful and consistent SVG icons.

### Backend (`/server`)
- **Node.js**: JavaScript runtime for the backend.
- **Hocuspocus**: A powerful WebSocket server for Yjs, built by the creators of TipTap.
- **ws**: Simple to use, blazing fast, and thoroughly tested WebSocket client and server for Node.js.

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites
- Node.js (v16 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Suganth-U/collab-markdown-editor.git
   cd collab-markdown-editor
   ```

2. Start the Backend Server:
   ```bash
   cd server
   npm install
   node index.js
   ```
   > The Hocuspocus Yjs Server will run on `ws://localhost:1234`

3. Start the Frontend Client (in a new terminal):
   ```bash
   cd client
   npm install
   npm run dev
   ```
   > The Vite development server will start, typically on `http://localhost:5173`

## 📁 Project Structure

```
collab-markdown-editor/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── App.jsx         # Main editor component and collaboration logic
│   │   ├── App.css         # Editor styling and Notion-style UI
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
└── server/                 # Node.js WebSocket backend
    ├── index.js            # Hocuspocus server entry point
    └── package.json
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
