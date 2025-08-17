import { useState } from "react";
import Startgames from "./components/Startgames";
import Gameplay from "./components/Gameplay";

function App() {

   const [isGameStarted, setIsGameStarted] = useState(false);

   const toggleGamePlay = () =>{
      setIsGameStarted((prev) => !prev);
   };
   
   return <>{isGameStarted ? <Gameplay /> :<Startgames toggle={toggleGamePlay}/>}</>;
}

export default App;
