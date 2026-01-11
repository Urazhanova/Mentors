import React, { useState } from 'react';
import './TopicInput.css';

interface TopicInputProps {
    onSend: (message: string) => void;
    isLoading: boolean;
}

export const TopicInput: React.FC<TopicInputProps> = ({ onSend, isLoading }) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim() && !isLoading) {
            onSend(input);
            setInput('');
        }
    };

    return (
        <form className="topic-input-container" onSubmit={handleSubmit}>
            <input
                type="text"
                className="topic-input"
                placeholder="О чем хотите спросить совет?"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
            />
            <button type="submit" className="send-btn" disabled={isLoading || !input.trim()}>
                {isLoading ? '...' : '→'}
            </button>
        </form>
    );
};
