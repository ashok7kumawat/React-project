import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp(){
  return(
    <div>
      <h1>Custom App!</h1>
    </div>
  )
}

const anotherElement=(
  <a href="https://google.com" target='_blank'>visit google</a>
)
  

const reactElement=React.createElement(
  'a',
  {href:'https://google.com',target:'_blank'},
  'click on it'
)
createRoot(document.getElementById('root')).render(
  
   <App /> 


   /*anotherElement  
   <MyApp />

   reactElement  */

)
