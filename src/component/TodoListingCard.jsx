import React from 'react'

const TodoListingCard = ({ task,
    setTask,
    setInputValue,
    setEditIndex,
    setIsEditing }) => {

    const deleteTask = (index) => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            const newdeleteData = task.filter((_, i) => i !== index);
            setTask(newdeleteData);
        }
    };

    const toggleComplete = (index) => {
        const updateTask = task.map((item, i) =>
            i === index ? { ...item, completed: !item.completed } : item
        );
        setTask(updateTask);
    };

    const editTask = (index) => {
        setInputValue(task[index].name); // input me value bhar do
        setEditIndex(index);            // kaunsa index edit ho raha
        setIsEditing(true);             // edit mode ON
    };



    return (
        <>
            {
                task.length > 0
                    ?
                    <ul className="space-y-4">
                        {
                            task.map((value, i) => {
                                return (
                                    <li key={i} className="flex items-center justify-between bg-white/10 p-4 rounded-xl border border-white/20 hover:bg-white/20 transition">

                                        <div className="flex items-center gap-3 text-white">
                                            <input type="checkbox" checked={value.completed} onChange={() => toggleComplete(i)} className="w-5 h-5 accent-purple-600" />
                                            <span className={`text-lg ${value.completed ? 'line-through text-gray-400' : ''}`}>{value.name}</span>
                                        </div>

                                        <div className="flex gap-4 text-sm">
                                            <button
                                                onClick={() => editTask(i)}
                                                className="text-green-400 hover:text-green-300 transition"
                                            >
                                                Edit
                                            </button>

                                            <button onClick={() => deleteTask(i)} className="text-red-400 hover:text-red-300 transition">
                                                Delete
                                            </button>
                                        </div>
                                    </li>
                                )
                            })
                        }
                    </ul >
                    :
                    <div className=' text-2xl text-purple-200'>
                        No tasks pending...
                    </div>
            }


        </>
    )
}

export default TodoListingCard