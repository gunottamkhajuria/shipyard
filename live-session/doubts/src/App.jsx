// "use client"

import { useState } from 'react'
import './App.css'
import Card, { Head } from './components/Card'


function App() {
  // let name = "Mangalam"
  const [name, setName] = useState(0)
  const handleClick = ()=>{
    // name = "Sachin"
    if(name<10)
    setName((prev)=> prev+1)
    console.log(name)
  }
  // if(name>=10){
  //   return (
  //     <div>
  //       You are done
  //     </div>
  //   )
  // }
  // else {
    return (
    <div>
      <Card name={name}></Card>
      {/* {
        (name>=5) ? (
          <div>You are done</div>
        ): 
      <button onClick={handleClick}>Click</button>
      } */}
    </div>
  )
// }
}

export default App
