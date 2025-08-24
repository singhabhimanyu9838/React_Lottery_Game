import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.jsx'
import Lottery from './Lottery.jsx'
import App2 from './App2.jsx'

createRoot(document.getElementById('root')).render(
  
  // <App />  //This is sample one of Lottery Ticket
  <App2/>    //This is sample no. 2 of lottery ticket

 
)
