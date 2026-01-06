import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import LanguageData from '../../data/language.json'
import Data from '../../data/poke.json'
import './PokemonMoves.css'

// Mapping des types anglais vers les clés françaises dans language.json
const typeMapping = {
    'normal': 'normale',
    'fighting': 'lutte',
    'flying': 'voler',
    'poison': 'poison',
    'ground': 'sol',
    'rock': 'rocher',
    'bug': 'bogue',
    'ghost': 'fantôme',
    'steel': 'acier',
    'fire': 'feu',
    'water': 'eau',
    'grass': 'herbe',
    'electric': 'électrique',
    'psychic': 'médium',
    'ice': 'glace',
    'dragon': 'dragon',
    'fairy': 'fée'
}

export default function PokemonMoves() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { language } = useLanguage()

    const pokemon = Data.find(p => p.id === parseInt(id))

    if (!pokemon) {
        return (
            <div className="pokemon-moves-container">
                <div className="pokemon-moves-card">
                    <p>Pokémon non trouvé</p>
                    <button onClick={() => navigate('/')}>Retour</button>
                </div>
            </div>
        )
    }

    const getPokemonName = () => {
        if (pokemon.names && pokemon.names[language]) {
            return pokemon.names[language]
        }
        if (pokemon.names && pokemon.names.fr) {
            return pokemon.names.fr
        }
        return pokemon.name || `Pokemon #${pokemon.id}`
    }

    const getBackLabel = () => {
        const labels = {
            'fr': 'Retour',
            'en': 'Back',
            'es': 'Volver',
            'de': 'Zurück',
            'it': 'Indietro',
            'ja': '戻る'
        }
        return labels[language] || 'Back'
    }

    const getTitle = () => {
        const titles = {
            'fr': 'Capacités de',
            'en': 'Moves of',
            'es': 'Movimientos de',
            'de': 'Attacken von',
            'it': 'Mosse di',
            'ja': 'のわざ'
        }
        return titles[language] || 'Moves of'
    }

    const getTypeInfo = (type) => {
        const typeKey = typeMapping[type.toLowerCase()] || type.toLowerCase()
        const typeData = LanguageData[typeKey]
        if (typeData) {
            return {
                name: typeData.traductions[language] || typeData.traductions.fr || type,
                color: typeData.backgroundColor
            }
        }
        return {
            name: type,
            color: '#A8A77A'
        }
    }

    return (
        <div className="pokemon-moves-container">
            <button 
                className="back-button"
                onClick={() => navigate(`/pokemon/${id}`)}
            >
                ← {getBackLabel()}
            </button>
            <div className="pokemon-moves-card">
                <div className="pokemon-moves-header">
                    <div className="pokemon-moves-image-container">
                        <img 
                            src={pokemon.image} 
                            alt={getPokemonName()}
                            className="pokemon-moves-image"
                        />
                    </div>
                    <div className="pokemon-moves-info">
                        <h1 className="pokemon-moves-name">{getPokemonName()}</h1>
                        <p className="pokemon-moves-id">No.{String(pokemon.id).padStart(3, '0')}</p>
                        <div className="pokemon-moves-types">
                            {pokemon.types && pokemon.types.map((type, index) => {
                                const typeInfo = getTypeInfo(type)
                                return (
                                    <span 
                                        key={index} 
                                        className="pokemon-moves-type-badge"
                                        style={{ backgroundColor: typeInfo.color }}
                                    >
                                        {typeInfo.name.toUpperCase()}
                                    </span>
                                )
                            })}
                        </div>
                        <div className="pokemon-moves-stats">
                            <span>{pokemon.height / 10}m</span>
                            <span>{pokemon.weight / 10}kg</span>
                        </div>
                    </div>
                </div>
                <div className="pokemon-moves-content">
                    <h2 className="pokemon-moves-title">
                        {getTitle()} {getPokemonName()}
                    </h2>
                    {pokemon.moves && pokemon.moves.length > 0 ? (
                        <ul className="pokemon-moves-list">
                            {pokemon.moves.map((move, index) => (
                                <li key={index} className="pokemon-moves-item">
                                    {move}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="no-moves">Aucune capacité disponible</p>
                    )}
                </div>
            </div>
        </div>
    )
}

