import Counter from "./components/Counter.jsx";
import {DollarConverter} from "./components/DollarConverter.jsx";
import {Products} from "./components/Products.jsx";
import {Bmi} from "./components/Bmi.jsx";

function App() {

  return (
   <>
       <Bmi/>
     <Counter/>
     <DollarConverter/>
     <Products/>
   </>
  )
}

export default App
