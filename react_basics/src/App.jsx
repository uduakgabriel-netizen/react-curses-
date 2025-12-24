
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

// function App() {
//   const [name, setName] = useState("")

//   return (
//     <div>
//       <input type="text" placeholder='who r u' onChange={(s)=> setName(s.target.value)}/>
//       <h2>how far {name}</h2>
    
//     {name ? (<h2>how far {name}</h2>) : (
//       <p>please enter your name</p>
//     )}
//     </div>
//   )
 
//  MAPPING THROUGH ARRAY IN REACT

// }
// function App() {
// const fruits = ["Apple", "Banana", "Mango"];

// return (
//   <div>
//     <h1>Fruits List</h1>
//     <ul>
//       {fruits.map((non, index) => (
//         <li key={index}>{non}</li>
//       ))}
//     </ul>
//   </div>
// );

// MAPPING WITH INDEX

// }
// function App() {
//   const names = ["John", "Jane", "Doe", "Alice", "Bob"];
  
//   return (
//     <div>
//       <h1>Names List</h1>
//       {names.map((name,index) =>
//       <p> {index+1} {name} </p>
//       )}
//     </div>
//   );
// }

// MAPPING THROUGH NUMBRS IN RACT

// function App() {
//   const numbers = [1,2,3,4,5];

//   return(
//     <div>
//     {numbers.map((num) => (
//       <p>{num *2+1}</p>
//     ))}
//   </div>
//   )
// }

// function App() {
//   const [colors] = useState(['rd','blu','black', 'grn'])

//   return(
//     <div>
//       {colors.map((num) => (
//         <p> {num}</p>
//       ))}
     
//     </div>
//   )
// }
function App() {
  // const [items, setItems] = useState([]);

  const [item, setItem] = useState(['book','yot','out','pin']);
//   <button onClick={() => setItems([...items, "Item"])}>
//   Add Item
// </button>
 return (
  <div>
   <button onClick={() => setItem([...item, 'book'])}>
      add item
  </button>
  {item.map((items,index) => (
  <p key={index}>{items}</p>
  )
  )}
  
  </div>
  )
}
export default App

// BIG WIN BRO