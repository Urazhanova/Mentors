
// We no longer import OpenAI directly on the client for security.
// Use the backend API instead.

export const generateResponse = async (
    _systemPrompt: string, // Deprecated
    _userMessage: string,
    _history: { role: 'user' | 'assistant' | 'system', content: string }[] = []
) => {
    throw new Error("Deprecated: Use generateResponseFromBackend instead");
};

export const generateResponseFromBackend = async (
    characterId: string,
    userMessage: string,
    history: { role: 'user' | 'assistant', content: string }[] = []
) => {
    try {
        const response = await fetch('http://localhost:3000/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                characterId,
                userMessage,
                history
            })
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();
        return data.reply;
    } catch (error) {
        console.error('Backend API Error:', error);
        return "Ментор не может ответить сейчас. (Проверьте, запущен ли сервер на порту 3000)";
    }
};
