import { useState } from 'react'
import './App.css'
import './new.css'


function App() {

  let [lottery , setLottery] = useState("000");
  let [message , setMessage] = useState("");

  const generateLottery = ()=>{
    let orgNo = Math.floor(Math.random() * 900) + 100;
    setLottery(orgNo);
    setMessage("");
  }

  let checkWin = ()=>{
    let no = lottery;
    console.log(no);
    let sum =0;
    while(no){
      sum += no%10;
      no = Math.floor(no / 10);
    } 
    if (sum === 15) {
      setMessage("🎉🎉Hurray! You Win!");
    } else {
      setMessage("❌ Try Again!");
    }

    console.log(sum);
  }

return (
  <div className="container">
    <h2>Your Lottery No. <b style={{ border: "2px solid", padding: "0 2px" }}>{lottery}</b></h2>
    <h3>{message || "Click 'Check Win' to see if you won!"}</h3>
    <button onClick={generateLottery}>Buy the Lottery</button>
    <button onClick={checkWin}>Check Win</button>
  </div>
);
}

export default App
