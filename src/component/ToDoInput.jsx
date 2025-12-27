import React, { useState } from 'react'

const ToDoInput = ({ inputValue,
    setInputValue,
    task,
    setTask,
    setToast,
    editIndex,
    setEditIndex,
    isEditing,
    setIsEditing }) => {

    const [error, setError] = useState("");


    const handleInput = (value) => {
        setInputValue(value)
    }

    const formHandler = (e) => {
        e.preventDefault();

        if (!inputValue) {
            return setError("Task cannot be empty!");
        }

        // ✅ DUPLICATE CHECK (edit ke waqt apna index skip karega)
        if (
            task.some(
                (t, i) => t.name === inputValue && i !== editIndex
            )
        ) {
            setError("Task already exists!");
            return;
        }

        // ✅ ✅ EDIT MODE
        if (isEditing) {
            const updatedTasks = task.map((item, i) =>
                i === editIndex ? { ...item, name: inputValue } : item
            );

            setTask(updatedTasks);
            setToast("Task Updated ✅");
            setIsEditing(false);
            setEditIndex(null);
        }
        // ✅ ✅ ADD MODE
        else {
            setTask((prev) => [

                { name: inputValue, completed: false }, ...prev
            ]);
            setToast("Task Added ✅");
        }

        setInputValue("");
        setError("");
    };

    return (
        <div className='mb-10'>
            <form onSubmit={formHandler} className="flex justify-center gap-3 md:gap-4 mb-1" >
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => handleInput(e.target.value)}
                    placeholder="Enter your task..."
                    className="flex-1 px-5 py-3 rounded-xl bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                />

                <button className="bg-purple-700 hover:bg-purple-800 hover:scale-105 active:scale-95 px-8 py-3 rounded-xl text-white text-sm md:text-lg transition-all">
                    {isEditing ? "UPDATE" : "ADD"}
                </button>
                

            </form>

            {/* ✅ RED WARNING */}
            {error && (
                <p className="text-red-400 mt-2 text-sm font-medium">
                    ⚠️ {error}
                </p>
            )}
        </div>
    )
}

export default ToDoInput