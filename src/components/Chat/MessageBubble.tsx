import React from 'react';
import './MessageBubble.css';

interface MessageProps {
    role: 'user' | 'assistant';
    content: string;
    characterName?: string;
    characterColor?: string;
}

export const MessageBubble: React.FC<MessageProps> = ({ role, content, characterName, characterColor }) => {
    const isUser = role === 'user';

    return (
        <div className={`message-bubble ${isUser ? 'user-bubble' : 'char-bubble'}`} style={!isUser ? { borderLeftColor: characterColor } : {}}>
            {!isUser && (
                <div className="bubble-author" style={{ color: characterColor }}>
                    {characterName}
                </div>
            )}
            <div className="bubble-content">
                {content}
            </div>
        </div>
    );
};
