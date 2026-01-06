import './App.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider, Outlet } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import Header from './base/header'
import Footer from './base/footer'
import Pokedex from './pokedex/pokedex'
import PokemonDetail from './pokedex/pokemon/PokemonDetail'

function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route element={<Layout />}>
        <Route path="/" element={<Pokedex />} />
        <Route path="/pokemon/:id" element={<PokemonDetail />} />
      </Route>
    )
  )

  return(
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  )
}

export default App
