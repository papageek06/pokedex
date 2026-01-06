import './style.css'
import { useLanguage } from '../context/LanguageContext'
import { Link } from 'react-router-dom'

export default function Header() {
    const { language, setLanguage } = useLanguage()

    const handleLanguageChange = (e) => {
        setLanguage(e.target.value)
    }

    return (
        <header>
            <div className='logo-container'>
                <Link to="/" className='logo-link'>
                    <div className='logo'>
                        <img src="src/data/logo.svg" alt='logo Pokedex' />
                    </div>
                </Link>
            </div>
            <div className="language-selector">
                <select 
                    name="language" 
                    id="language"
                    value={language}
                    onChange={handleLanguageChange}
                >
                    <option value="fr">fr</option>
                    <option value="en">en</option>
                    <option value="es">es</option>
                    <option value="de">de</option>
                    <option value="it">it</option>
                    <option value="ja">ja</option>
                </select>
            </div>
        </header>
    )
}