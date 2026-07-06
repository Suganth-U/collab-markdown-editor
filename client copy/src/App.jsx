import { useState, useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Collaboration from '@tiptap/extension-collaboration';
import CollaborationCursor from '@tiptap/extension-collaboration-cursor';
import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';
import { Bold, Italic, Strikethrough, Heading1, Heading2, List, ListOrdered, Quote, Code } from 'lucide-react';
import './App.css';

const colors = ['#958DF1', '#F98181', '#FBCE76', '#EA839A', '#00E0FF', '#4ADE80'];
const getRandomColor = () => colors[Math.floor(Math.random() * colors.length)];
const getRandomName = () => `User ${Math.floor(Math.random() * 1000)}`;

const MenuBar = ({ editor }) => {
  if (!editor) {
    return null;
  }

  return (
    <div className="menu-bar">
      <button onClick={() => editor.chain().focus().toggleBold().run()} className={editor.isActive('bold') ? 'is-active' : ''}><Bold size={18} /></button>
      <button onClick={() => editor.chain().focus().toggleItalic().run()} className={editor.isActive('italic') ? 'is-active' : ''}><Italic size={18} /></button>
      <button onClick={() => editor.chain().focus().toggleStrike().run()} className={editor.isActive('strike') ? 'is-active' : ''}><Strikethrough size={18} /></button>
      <div className="divider"></div>
      <button onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} className={editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}><Heading1 size={18} /></button>
      <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}><Heading2 size={18} /></button>
      <div className="divider"></div>
      <button onClick={() => editor.chain().focus().toggleBulletList().run()} className={editor.isActive('bulletList') ? 'is-active' : ''}><List size={18} /></button>
      <button onClick={() => editor.chain().focus().toggleOrderedList().run()} className={editor.isActive('orderedList') ? 'is-active' : ''}><ListOrdered size={18} /></button>
      <button onClick={() => editor.chain().focus().toggleBlockquote().run()} className={editor.isActive('blockquote') ? 'is-active' : ''}><Quote size={18} /></button>
      <button onClick={() => editor.chain().focus().toggleCodeBlock().run()} className={editor.isActive('codeBlock') ? 'is-active' : ''}><Code size={18} /></button>
    </div>
  );
};

const ydoc = new Y.Doc();
const provider = new WebsocketProvider(
  'ws://localhost:1234',
  'collab-room',
  ydoc
);

export default function App() {
  const [status, setStatus] = useState('connecting');
  const [currentUser] = useState({
    name: getRandomName(),
    color: getRandomColor(),
  });

  useEffect(() => {
    const handleStatus = event => setStatus(event.status);
    provider.on('status', handleStatus);
    
    return () => {
      provider.off('status', handleStatus);
    };
  }, []);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        history: false, // Collaboration comes with its own history handling
      }),
      Collaboration.configure({
        document: ydoc,
      }),
      CollaborationCursor.configure({
        provider: provider,
        user: {
          name: currentUser.name,
          color: currentUser.color,
        },
      }),
    ],
  });

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-title">
          <h1>CollabDocs</h1>
          <span className="badge">Pro</span>
        </div>
        
        <div className="header-right">
          <div className="user-info">
            <div className="avatar" style={{ backgroundColor: currentUser.color }}>
              {currentUser.name.charAt(0)}
            </div>
            <span>{currentUser.name}</span>
          </div>
          <div className={`status-indicator ${status}`}>
            {status === 'connected' ? '🟢 Live' : '🔴 Offline'}
          </div>
        </div>
      </header>
      
      <main className="editor-workspace notion-style">
        <div className="editor-wrapper">
          <MenuBar editor={editor} />
          <div className="editor-scroll-area">
             <EditorContent editor={editor} className="tiptap-editor" />
          </div>
        </div>
      </main>
    </div>
  );
}
