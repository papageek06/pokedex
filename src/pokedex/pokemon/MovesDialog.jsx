import React from 'react'
import { useLanguage } from '../../context/LanguageContext'
import './MovesDialog.css'

export default function MovesDialog({ pokemon, onClose }) {
    const { language } = useLanguage()

    const getTitle = () => {
        const titles = {
            'fr': 'Capacités du Pokémon',
            'en': 'Pokemon Moves',
            'es': 'Movimientos del Pokémon',
            'de': 'Pokemon-Attacken',
            'it': 'Mosse del Pokémon',
            'ja': 'ポケモンのわざ'
        }
        return titles[language] || 'Pokemon Moves'
    }

    const getCancelLabel = () => {
        const labels = {
            'fr': 'ANNULER',
            'en': 'CANCEL',
            'es': 'CANCELAR',
            'de': 'ABBRECHEN',
            'it': 'ANNULLA',
            'ja': 'キャンセル'
        }
        return labels[language] || 'CANCEL'
    }

    return (
        <div className="moves-dialog-overlay" onClick={onClose}>
            <div className="moves-dialog" onClick={(e) => e.stopPropagation()}>
                <div className="moves-dialog-header">
                    <h2>{getTitle()}</h2>
                </div>
                <div className="moves-dialog-content">
                    {pokemon.moves && pokemon.moves.length > 0 ? (
                        <ul className="moves-list">
                            {pokemon.moves.map((move, index) => (
                                <li key={index} className="move-item">
                                    {move}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>Aucune capacité disponible</p>
                    )}
                </div>
                <div className="moves-dialog-footer">
                    <button className="cancel-button" onClick={onClose}>
                        {getCancelLabel()}
                    </button>
                </div>
            </div>
        </div>
    )
}

