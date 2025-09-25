import { useState } from 'react'
// import './App.css'
import Home from './component/Page'
import Index from './component2/project_1'
import Color from './component2/project_2/Color'
import StarRate from './component2/project_3/StarRate'
import Container from './component/Container'
import Input from './component2/project_4/input.jsx'





function App() {

  const [count, setCount] = useState(1)
  const [dark, setDark] = useState(false)

  function item() {
    return [count, count + 1, count + 2]
  }
  let theme =
  {
    backgroundColor: dark ? "#333" : "#FFF",
    color: dark ? "#FFF" : "#333"

  }


  function toggle(){
    setDark((prev)=>!prev)
  }


  return (
    <>

     
    </>
  )
}

export default App
