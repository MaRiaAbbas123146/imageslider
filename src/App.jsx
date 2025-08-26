import { useState } from 'react'
import Imageslider from './components'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Imageslider
        url={"https://picsum.photos/v2/list"}
        page={1}
        limit={4}
      />

    </>
  )
}

export default App
