import React, { useState } from "react";
import "./ToDoList.css";


function ToDoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  function inputNewTask(event) {
    setNewTask(event.target.value);
  }

  function addTask() {
    if(newTask.trim() !== ""){
       setTasks(t=>[...tasks,newTask])
    setNewTask("");
    }
  }
  function removeTask(index) {
    const updatedList=tasks.filter((_,i)=>i!==index);
    setTasks(updatedList);
  }

  function moveTaskUp(index) {
    if(index>0){
      const updatedList=[...tasks];
      [updatedList[index],updatedList[index-1]]=[updatedList[index-1],updatedList[index]]
      setTasks(updatedList);
    }
  }
  function moveTaskDown(index) {
     if(index<tasks.length-1){
      const updatedList=[...tasks];
      [updatedList[index],updatedList[index+1]]=[updatedList[index+1],updatedList[index]]
      setTasks(updatedList);
    }
  }

  return (
    <div className="to-do-list">
      <h1>To-Do-List</h1>
      <div>
        <input 
        type="text" 
        placeholder="Enter a Task"
        value={newTask}
        onChange={inputNewTask}
        />
        <button
        className="add-button"
        onClick={addTask}>
            Add</button>
      </div>
        <ol> 
            {tasks.map((task,index)=>
            <li key={index}>
                <span className="task">{task}</span>
                <button
                className="delete-button"
                onClick={() => removeTask(index)}>
                    delete</button>
                    <button
                className="move-button"
                onClick={() => moveTaskUp(index)}>
                    UP</button>
                      <button
                className="move-button"
                onClick={() => moveTaskDown(index)}>
                    DOWN</button>
            </li>)}
        </ol>
    


    </div>
  );
}

export default ToDoList;
