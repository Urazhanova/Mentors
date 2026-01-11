import React from 'react';
import './CharacterCard.css';

interface CharacterProps {
    name: string;
    role: string;
    isActive: boolean;
    isSpeaking: boolean;
    color: string; // CSS variable or hex
    imageUrl?: string; // Placeholder for now
}

export const CharacterCard: React.FC<CharacterProps> = ({
    name,
    role,
    isActive,
    isSpeaking,
    color
}) => {
    return (
        <div
            className={`character-card ${isActive ? 'active' : ''} ${isSpeaking ? 'speaking' : ''}`}
            style={{ '--char-color': color } as React.CSSProperties}
        >
            <div className="avatar-frame">
                <div className="avatar-placeholder" style={{ backgroundColor: color }}>
                    {name[0]}
                </div>
                {isSpeaking && <div className="speaking-ring"></div>}
            </div>

            <div className="character-info">
                <h3 className="character-name">{name}</h3>
                <span className="character-role">{role}</span>
            </div>
        </div>
    );
};
