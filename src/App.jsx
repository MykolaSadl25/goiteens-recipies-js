
import './App.css'
import Title from './components/Title'
import Recipe from './components/Recipe'
import recipies from "../recipies.json"

function App() {

  return (
    <>
      <Title text="Recipies"></Title>
      <Recipe recipies={recipies}></Recipe>
    </>
  )
}

export default App
