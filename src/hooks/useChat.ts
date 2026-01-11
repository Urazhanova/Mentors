import { useState, useCallback } from 'react';
import { generateResponseFromBackend } from '../lib/openai';


export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    characterId?: string;
    timestamp: number;
}

export interface Character {
    id: string;
    name: string;
    role: string;
    color: string;
    isActive: boolean;
    isSpeaking: boolean;
    systemPrompt: string;
}

export const useChat = (initialCharacters: Character[]) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [characters, setCharacters] = useState<Character[]>(initialCharacters);

    const sendMessage = useCallback(async (content: string) => {
        // 1. Add User Message
        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content,
            timestamp: Date.now()
        };
        setMessages(prev => [...prev, userMsg]);
        setIsProcessing(true);

        try {
            // 2. Determine who should speak
            // For Phase 1/2: All active characters speak in order (or parallel?)
            // Let's make them speak in sequence for better readability

            const activeChars = characters.filter(c => c.isActive);
            let currentHistory = [...messages, userMsg];

            for (const char of activeChars) {
                // Set speaking status
                setCharacters(chars => chars.map(c =>
                    c.id === char.id ? { ...c, isSpeaking: true } : c
                ));

                // Generate response with UPDATED history
                const responseText = await generateResponseFromBackend(
                    char.id,
                    content,
                    currentHistory.map(m => ({ role: m.role, content: m.content }))
                );

                if (responseText) {
                    const charMsg: Message = {
                        id: Date.now().toString() + char.id,
                        role: 'assistant',
                        content: responseText,
                        characterId: char.id,
                        timestamp: Date.now()
                    };

                    // Update valid history for next char
                    currentHistory = [...currentHistory, charMsg];
                    // Update UI progressively
                    console.log("Adding message to state:", charMsg);
                    setMessages(prev => [...prev, charMsg]);
                }

                // Stop speaking
                setCharacters(chars => chars.map(c =>
                    c.id === char.id ? { ...c, isSpeaking: false } : c
                ));
            }

        } catch (error) {
            console.error('Chat error:', error);
        } finally {
            setIsProcessing(false);
        }
    }, [characters, messages]);

    return {
        messages,
        sendMessage,
        isProcessing,
        characters,
        setCharacters
    };
};
