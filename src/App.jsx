import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [quotes, setevent] = useState([])
useEffect(()=>{
  fetch("https://dummyjson.com/quotes")
  .then(res=>res.json() )
  .then(data=>setevent(data.quotes))
},[])
    return(<div style={{textAlign:"left"}}>
                          <h1 style={{textAlign:"center"}}>Quotes</h1>
                           {quotes.map((cc)=>(
            <h3><li key={cc.id}>{cc.quote}-{cc.author}</li>
         </h3> ))}

</div>)
}
export default App
