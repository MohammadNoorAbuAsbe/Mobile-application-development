import { use, useEffect, useState } from "react";

export default function Timer(props) {
  const [seconds, setSeconds] = useState(0);
  
  useEffect(() => {
    console.log("Timer Started");
    const interval = setInterval(() => {setSeconds(prevSeconds => prevSeconds + 1);}, 1000);      
    return () => {
      clearInterval(interval);
      console.log("Timer Stopped");
    };
}, []);

  return (
    <div>
      Timer: {seconds} seconds
    </div>
  );
}
