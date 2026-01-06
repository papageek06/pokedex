import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import LanguageData from '../../data/language.json'
import Data from '../../data/poke.json'
import './PokemonDetail.css'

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

export default function PokemonDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { language } = useLanguage()

    const pokemon = Data.find(p => p.id === parseInt(id))

    if (!pokemon) {
        return (
            <div className="pokemon-detail-container">
                <div className="pokemon-detail-card">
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

    const getMovesLabel = () => {
        const labels = {
            'fr': 'CAPACITÉS',
            'en': 'MOVES',
            'es': 'MOVIMIENTOS',
            'de': 'ATTACKEN',
            'it': 'MOSSE',
            'ja': 'わざ'
        }
        return labels[language] || 'MOVES'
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
        <div className="pokemon-detail-container">
            <button 
                className="back-button"
                onClick={() => navigate('/')}
            >
                ← {getBackLabel()}
            </button>
            <div className="pokemon-detail-card">
                <h1 className="pokemon-detail-name">{getPokemonName()}</h1>
                <div className="pokemon-detail-image-container">
                    <img 
                        src={pokemon.image} 
                        alt={getPokemonName()}
                        className="pokemon-detail-image"
                    />
                </div>
                <div className="pokemon-detail-types">
                    {pokemon.types && pokemon.types.map((type, index) => {
                        const typeInfo = getTypeInfo(type)
                        return (
                            <span 
                                key={index} 
                                className="pokemon-detail-type-badge"
                                style={{ backgroundColor: typeInfo.color }}
                            >
                                {typeInfo.name.toUpperCase()}
                            </span>
                        )
                    })}
                </div>
                <div className="pokemon-detail-stats">
                    <span>{pokemon.height / 10}m</span>
                    <span>{pokemon.weight / 10}kg</span>
                </div>
                <div className="pokemon-detail-moves">
                    <h3 className="pokemon-detail-moves-title">
                        {getMovesLabel()}
                    </h3>
                    {pokemon.moves && pokemon.moves.length > 0 ? (
                        <ul className="pokemon-detail-moves-list">
                            {pokemon.moves.map((move, index) => (
                                <li key={index} className="pokemon-detail-moves-item">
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

