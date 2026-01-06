import React, { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import LanguageData from '../data/language.json'
import Data from '../data/poke.json'
import Pokemon from './pokemon/pokemon'
import './stylePokedex.css'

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

export default function Pokedex() {
    const [searchTerm, setSearchTerm] = useState('')
    const { language } = useLanguage()

    // Fonction pour obtenir le nom traduit d'un type
    const getTypeName = (type) => {
        const typeKey = typeMapping[type.toLowerCase()] || type.toLowerCase()
        const typeData = LanguageData[typeKey]
        if (typeData) {
            return typeData.traductions[language] || typeData.traductions.fr || type
        }
        return type
    }

    // Fonction pour vérifier si un Pokémon correspond à la recherche
    const matchesSearch = (pokemon) => {
        if (!searchTerm) return true

        const searchLower = searchTerm.toLowerCase().trim()
        
        // Recherche par nom
        const pokemonName = pokemon.names?.[language] || pokemon.names?.fr || pokemon.name || ''
        if (pokemonName.toLowerCase().includes(searchLower)) {
            return true
        }

        // Recherche par ID
        if (pokemon.id.toString().includes(searchLower)) {
            return true
        }

        // Recherche par type
        if (pokemon.types && pokemon.types.length > 0) {
            for (const type of pokemon.types) {
                const typeName = getTypeName(type)
                // Recherche par nom de type dans la langue actuelle
                if (typeName.toLowerCase().includes(searchLower)) {
                    return true
                }
                // Recherche aussi par nom de type en anglais (pour compatibilité)
                if (type.toLowerCase().includes(searchLower)) {
                    return true
                }
            }
        }

        return false
    }

    const filteredPokemon = Data.filter(matchesSearch)

    // Obtenir tous les types disponibles pour les filtres rapides
    const getAllTypes = () => {
        const types = []
        for (const [key, value] of Object.entries(LanguageData)) {
            const typeName = value.traductions[language] || value.traductions.fr
            types.push({
                key: key,
                name: typeName,
                color: value.backgroundColor,
                englishKey: Object.keys(typeMapping).find(k => typeMapping[k] === key) || key
            })
        }
        return types.sort((a, b) => a.name.localeCompare(b.name))
    }

    const handleTypeClick = (typeName) => {
        setSearchTerm(typeName)
    }

    const clearSearch = () => {
        setSearchTerm('')
    }

    return (
        <div className="pokedex-container">
            <div className="search-container">
                <div className="search-input-wrapper">
                    <input
                        type="text"
                        placeholder={language === 'fr' ? 'Rechercher par nom, ID ou type (ex: poison, plante, feu...)' : 
                                     language === 'es' ? 'Buscar por nombre, ID o tipo (ej: veneno, planta, fuego...)' :
                                     language === 'de' ? 'Suche nach Name, ID oder Typ (z.B. Gift, Pflanze, Feuer...)' :
                                     language === 'it' ? 'Cerca per nome, ID o tipo (es: veleno, erba, fuoco...)' :
                                     language === 'ja' ? '名前、ID、またはタイプで検索（例：どく、くさ、ほのお...）' :
                                     'Search by name, ID or type (e.g: poison, grass, fire...)'}
                        className="search-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {searchTerm && (
                        <button className="clear-search-button" onClick={clearSearch}>
                            ×
                        </button>
                    )}
                </div>
                <div className="type-filters">
                    {getAllTypes().map((type) => (
                        <button
                            key={type.key}
                            className={`type-filter-button ${searchTerm.toLowerCase() === type.name.toLowerCase() ? 'active' : ''}`}
                            style={{ backgroundColor: type.color }}
                            onClick={() => handleTypeClick(type.name)}
                            title={type.name}
                        >
                            {type.name}
                        </button>
                    ))}
                </div>
            </div>
            <div className="pokemon-grid">
                {filteredPokemon.map((pokemon) => (
                    <Pokemon key={pokemon.id} pokemon={pokemon} />
                ))}
            </div>
        </div>
    )
}