import AppName from "./compenents/AppName";
import AddTo from "./compenents/AddTo";
import ToItem1 from "./compenents/ToItem1";
import ToItem2 from "./compenents/ToItem2";
import "./App.css";

function App() {
  return (
    <center className='todo-container'>
      <AppName />
      <AddTo />
      <ToItem1 />
      <ToItem2 />

    </center>
  )
}

export default App
