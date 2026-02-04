import AppName from "./compenents/AppName";
import AddTo from "./compenents/AddTo";
import TodoItem from "./compenents/TodoItem";
import "./App.css";
import TodoItems from "./compenents/Todoitems";

function App() {

  const todoItem = [{
    name: "Buy Milk",
    date: "4/10/2023"
  }, {
    name: "Walk the Dog",
    date: "4/11/2023"
  },  {
    name: "Go to Gym",
    date: "4/12/2023"
  }];
  
  return (
    <center className='todo-container'>
      <AppName />
      <AddTo />
      <TodoItems todoItems={todoItem} />

    </center>
  )
}

export default App
