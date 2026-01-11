import { useCallback, useState } from 'react';

interface QuestionLog {
    timestamp: number;
    question: string;
}

const STORAGE_KEY = 'mentor_table_questions';

export const useAnalytics = () => {
    const [logs, setLogs] = useState<QuestionLog[]>(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    const logQuestion = useCallback((question: string) => {
        const newLog = { timestamp: Date.now(), question };
        setLogs(prev => {
            const updated = [...prev, newLog];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            return updated;
        });
    }, []);

    const downloadLogs = useCallback(() => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logs, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "question_analytics.json");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    }, [logs]);

    return { logQuestion, downloadLogs, logs };
};
