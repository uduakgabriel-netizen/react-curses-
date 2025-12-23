
import { useState } from 'react'
import './App.css'


//event handling in react



// function App() {

//   const sayHello = () => {
//     alert("this page is under construction")
//   }
//   return <button onClick={sayHello}> click me button</button>  
// }

// const greet =() => "Hello World!"


// usstate hook in react

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)} className='ho'>Increase</button>
//       <button onClick={() => setCount(count - 1)}>Decrease</button>
//     </div>
//   )
// }
// input handling in react

function App() {
  const [name, setName] = useState("")

  return (
    <div>
      <input type="text" placeholder='who r u' onChange={(s)=> setName(s.target.value)}/>
      <h2>how far {name}</h2>
    
    {name ? (<h2>how far {name}</h2>) : (
      <p>please enter your name</p>
    )}
    </div>
  )
 
}
export default App