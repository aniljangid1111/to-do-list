import { useEffect, useState } from "react";
import ToDoInput from "../component/ToDoInput";
import TodoListingCard from "../component/TodoListingCard";


const getlocaldata = () => {
    const data = localStorage.getItem('ToDoList')
    return data ? JSON.parse(data) : []
}

const ToDoList = () => {

    const [inputValue, setInputValue] = useState("")
    const [task, setTask] = useState(getlocaldata)
    const [toast, setToast] = useState("");  // Success message

    const [editIndex, setEditIndex] = useState(null); // kis index ko edit kar rahe ho
    const [isEditing, setIsEditing] = useState(false); // edit mode on/off



    useEffect(() => {

        localStorage.setItem("ToDoList", JSON.stringify(task));
    }, [task]);


    useEffect(() => {
        if (toast) {
            const timer = setTimeout(() => {
                setToast("");
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [toast]);



    return (
        <div className="min-h-screen w-full flex items-center justify-center  px-4">
            {toast && (
                <div className="fixed top-5 right-5 bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg z-50 animate-bounce">
                    {toast}
                </div>
            )}


            {/* Glass Card */}
            <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">

                {/* Title */}
                <h1 className="text-5xl font-bold text-center text-white mb-10">
                    ✅ To-Do List
                </h1>


                {/* Input Section */}
                <ToDoInput
                    inputValue={inputValue} setInputValue={setInputValue}
                    task={task} setTask={setTask}
                    setToast={setToast}
                    editIndex={editIndex} setEditIndex={setEditIndex}
                    isEditing={isEditing} setIsEditing={setIsEditing}
                />

                {/* Task List */}
                <TodoListingCard task={task} setTask={setTask} setInputValue={setInputValue}
                    setEditIndex={setEditIndex}
                    setIsEditing={setIsEditing} />

                <button
                    onClick={() => {
                        if (window.confirm("Clear all tasks?")) {
                            setTask([]);
                            localStorage.removeItem("ToDoList");
                            setToast("All tasks cleared 🗑️");
                        }
                    }}
                    className={`bg-red-600 hover:bg-red-400 transition-all px-6 py-3  rounded-xl text-white mt-6 ${task.length > 0 ? "block" : "hidden"}`}
                >
                    Clear All Tasks
                </button>

            </div>
        </div >

    );
};

export default ToDoList;
