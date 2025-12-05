export default function Header() {
    return (
        <header>
            <div>
             <img src={logo} alt="Pokedex" />
            <h1>Pokedex</h1>   
            </div>
            <div><select name="language" id="language">
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="it">Italian</option>
                <option value="ja">Japanese</option>
            </select>
            </div>
            
        </header>
    )
}