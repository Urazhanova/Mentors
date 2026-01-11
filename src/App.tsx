import React, { useEffect, useRef } from 'react';
import { Layout } from './components/Layout';
import { RoundTable } from './components/Table/RoundTable';
import { TopicInput } from './components/Controls/TopicInput';
import { MessageBubble } from './components/Chat/MessageBubble';
import { useChat } from './hooks/useChat';
import { PROMPTS } from './lib/prompts';
import './App.css';

const INITIAL_CHARACTERS = [
  {
    id: 'tesla',
    name: 'Никола Тесла',
    role: 'Визионер',
    color: 'var(--color-tesla)',
    isActive: true,
    isSpeaking: false,
    systemPrompt: PROMPTS.TESLA
  },
  {
    id: 'holmes',
    name: 'Шерлок Холмс',
    role: 'Логик',
    color: 'var(--color-holmes)',
    isActive: true,
    isSpeaking: false,
    systemPrompt: PROMPTS.HOLMES
  },
  {
    id: 'mozart',
    name: 'Моцарт',
    role: 'Творец',
    color: 'var(--color-mozart)',
    isActive: true,
    isSpeaking: false,
    systemPrompt: PROMPTS.MOZART
  }
];

import { useAnalytics } from './hooks/useAnalytics';

function App() {
  const { messages, sendMessage, isProcessing, characters } = useChat(INITIAL_CHARACTERS);
  const { logQuestion } = useAnalytics();
  const chatEndRef = useRef<HTMLDivElement>(null);

  console.log("App Render. Messages count:", messages.length);
  console.log("Messages content:", messages);

  const handleSend = (msg: string) => {
    logQuestion(msg);
    sendMessage(msg);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <Layout>
      <div className="center-stage">
        <div style={{ flex: '0 0 auto', width: '100%', textAlign: 'center', paddingTop: '20px' }}>
          <h1 className="app-title">Стол Ментора</h1>
          <p className="app-subtitle">Интеллектуальная дискуссия с историей</p>
        </div>

        {/* Visual Stage */}
        <div style={{ flex: '0 0 auto', marginTop: '20px', marginBottom: '20px' }}>
          <RoundTable characters={characters} />
        </div>

        {/* Chat Area - Scrollable */}
        <div className="chat-area" style={{
          flex: 1,
          width: '100%',
          maxWidth: '800px',
          overflowY: 'auto',
          padding: '0 20px',
          marginBottom: '20px',
          minHeight: '200px', // Force visibility
          border: '1px dashed rgba(255,255,255,0.2)', // Visual guide
          background: 'rgba(0,0,0,0.2)' // Visual guide

        }}>
          {messages.length === 0 && (
            <div style={{ textAlign: 'center', opacity: 0.5, marginTop: '50px' }}>
              Задайте вопрос, и менторы обсудят его.
            </div>
          )}

          {messages.map(msg => {
            const char = characters.find(c => c.id === msg.characterId);
            return (
              <MessageBubble
                key={msg.id}
                role={msg.role}
                content={msg.content}
                characterName={char?.name}
                characterColor={char?.color}
              />
            );
          })}

          {isProcessing && (
            <div style={{ textAlign: 'center', opacity: 0.7, padding: '10px' }}>
              <span className="typing-indicator">Менторы размышляют...</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div style={{ flex: '0 0 auto', width: '100%', paddingBottom: '30px', paddingLeft: '20px', paddingRight: '20px' }}>
          <TopicInput onSend={handleSend} isLoading={isProcessing} />
        </div>
      </div>
    </Layout>
  );
}

export default App;
