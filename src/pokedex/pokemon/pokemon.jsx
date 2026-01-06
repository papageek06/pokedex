import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import LanguageData from '../../data/language.json'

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

export default function Pokemon({ pokemon }) {
    const { language } = useLanguage()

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

    // Obtenir le nom du Pokémon selon la langue sélectionnée
    const getPokemonName = () => {
        if (pokemon.names && pokemon.names[language]) {
            return pokemon.names[language]
        }
        // Fallback vers français si la langue n'est pas disponible
        if (pokemon.names && pokemon.names.fr) {
            return pokemon.names.fr
        }
        // Fallback vers le nom par défaut
        return pokemon.name || `Pokemon #${pokemon.id}`
    }

    return (
        <Link to={`/pokemon/${pokemon.id}`} className="pokemon-card-link">
            <div className="pokemon-card">
                <p className="pokemon-id">No.{String(pokemon.id).padStart(3, '0')}</p>
                <h2 className="pokemon-name">
                    {getPokemonName()}
                </h2>
                <div className="pokemon-image-container">
                    <img 
                        src={pokemon.image} 
                        alt={getPokemonName()}
                        className="pokemon-image"
                    />
                </div>
                <div className="pokemon-types">
                    {pokemon.types && pokemon.types.map((type, index) => {
                        const typeInfo = getTypeInfo(type)
                        return (
                            <span 
                                key={index} 
                                className="type-badge"
                                style={{ backgroundColor: typeInfo.color }}
                            >
                                {typeInfo.name.toUpperCase()}
                            </span>
                        )
                    })}
                </div>
            </div>
        </Link>
    )
}