import Card from "./Card/Card";
import './Stopwatch.css'
import { useState,useEffect } from "react";


function Stopwatch() {
    const [time, setTime] = useState(0);
    const [running, setRunning] = useState(false);
    
  
    useEffect(() => {
      let timer;
      if (running) {
        timer = setInterval(() => setTime(t => t + 10), 10);
      }
      return () => clearInterval(timer);
    }, [running]);

    const format = (t) => {
    const h = String(Math.floor(t / 3600000)).padStart(2, '0');
    const m = String(Math.floor((t % 3600000) / 60000)).padStart(2, '0');
    const s = String(Math.floor((t % 60000) / 1000)).padStart(2, '0');
    const ms = String(Math.floor((t % 1000) / 10)).padStart(2, '0');
    return h + ":" + m + ":" + s + ":" + ms;

  }

    

return(
            <>
            <Card>
      
             <h1>STOP CLOCK IN REACT</h1>

             
             <div className="time">{format(time)}</div>  
           
          
            
        
            <div class="container">
            <button className="a" onClick={() => setRunning(true)}>Start</button>
        <button className="b" onClick={() => setRunning(false)}>Stop</button>
        <button className="c" onClick={() => { setRunning(false); setTime(0); }}>Reset</button>
    
            </div>
               
            </Card>
           
    
          
            
            
            
            </>
           
    
        )
    }

export default Stopwatch;