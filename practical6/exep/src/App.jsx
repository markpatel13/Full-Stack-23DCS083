//Done by me that's why the code is not working so not complete.
// import React from 'react'

// const App = () => {
//   return (
//     <div className="container">

//       <div className="inner-container">

//        <h1 className='content'>Get Things Done!</h1>

//       <div className="input-box">

//       <div className="search">
//         <p>enter input</p>
//       </div>

//       <div className="search-btn">
//         <p>Add task</p>
//       </div>

//       </div>

//       <div className="task">
//         Task1
//       </div>

//       </div>

      
//     </div>
//   )
// }

// export default App

import React, { useState } from 'react';
import { FaEdit, FaTrash, } from 'react-icons/fa';
import { MdModeEditOutline } from 'react-icons/md';
import { FaDeleteLeft } from 'react-icons/fa6';

const App = () => {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const handleAddTask = () => {
    if (task.trim() !== '') {
      setTasks([...tasks, task]);
      setTask('');
    }
  };

  const handleDelete = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  //so i want to edit the task not by opening a prompt but by clicking the edit button and directly updating in the current task list
  const handleEdit = (index) => {
    const updatedTask = prompt('Edit task:', tasks[index]);
    if (updatedTask !== null && updatedTask.trim() !== '') {
      const updatedTasks = tasks.map((t, i) => (i === index ? updatedTask : t));
      setTasks(updatedTasks);
    } else {
      alert('Task cannot be empty');
    }
  };

  return (
    <div className='flex items-center justify-center min-h-screen '>
    <div className="flex items-center justify-center bg-purple-800 border-[0.75rem] border-[#8758ff] rounded-xl">
      <div className="bg-[#0f0f2d] p-6  w-80 shadow-xl">
        <h1 className="text-white text-xl font-bold text-center mb-4">Get Things Done !</h1>
        <div className="flex">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="What is the task today?"
            className="flex-1 px-3 py-2 rounded-l-md text-white bg-[#1f1f3d] placeholder-gray-400 outline-none"
          />
          <button
            onClick={handleAddTask}
            className="bg-purple-400 hover:bg-purple-500 text-white px-4 py-2 rounded-r-md text-l cursor-pointer text-l"
          >
            Add Task
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {tasks.map((t, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-purple-400 text-white px-4 py-2 rounded-md"
            >
              <span>{t}</span>
              <div className="space-x-2">
                <button  className="cursor-pointer" onClick={() =>handleEdit(index)}><MdModeEditOutline /></button>
                <button className="cursor-pointer"onClick={() => handleDelete(index)}><FaDeleteLeft /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
};

export default App;
