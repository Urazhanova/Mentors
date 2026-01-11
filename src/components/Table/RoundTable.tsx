import React from 'react';
import { CharacterCard } from './CharacterCard';
import './RoundTable.css';

interface Character {
    id: string;
    name: string;
    role: string;
    color: string;
    isActive: boolean;
    isSpeaking: boolean;
}

interface RoundTableProps {
    characters: Character[];
}

export const RoundTable: React.FC<RoundTableProps> = ({ characters }) => {
    // Logic to position characters in a semi-circle or circle
    // For 3 characters, we place them at angles: -45, 0, 45 (Front facing)

    return (
        <div className="round-table-container">
            <div className="table-surface">
                <div className="table-glow"></div>
            </div>

            <div className="characters-orbit">
                {characters.map((char, index) => (
                    <div key={char.id} className={`orbit-position pos-${index}`}>
                        <CharacterCard {...char} />
                    </div>
                ))}
            </div>
        </div>
    );
};
