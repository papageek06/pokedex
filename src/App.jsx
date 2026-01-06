import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import Header from './base/header'
import Footer from './base/footer'
import Pokedex from './pokedex/pokedex'
import PokemonDetail from './pokedex/pokemon/PokemonDetail'


function App() {
 
  return(
    <LanguageProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Pokedex />} />
          <Route path="/pokemon/:id" element={<PokemonDetail />} />
        </Routes>
        <Footer />
      </Router>
    </LanguageProvider>
  )
}

export default App
