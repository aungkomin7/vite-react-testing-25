import { Circle, CircleCheckBig, Trash, X } from "lucide-react";
import React, { useState } from "react";

const Todo = () => {
  const x = [
    // { id: 1, task: "Learn HTML basics", completed: false },
    // { id: 2, task: "Practice TailwindCSS utilities", completed: false },
    // { id: 3, task: "Build a simple landing page", completed: false },
    // { id: 4, task: "Study JavaScript DOM methods", completed: false },
    // { id: 5, task: "Create a preloader animation", completed: false },
  ];
  const [todos, setTodos] = useState(x);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleDelete = (e) => {
    const currentId = parseInt(e.target.id);

    setTodos(todos.filter((el) => el.id !== currentId));
  };

  const handleCheck = (e) => {
    const currentId = parseInt(e.target.id);
    setTodos(
      todos.map((el) =>
        el.id === currentId ? { ...el, completed: !el.completed } : el
      )
    );
  };

  const addTask = () => {
    const newTask = text.trim();

    // Empty input
    if (!newTask) {
      setError("Task cannot be empty!");
      return;
    }

    // Duplicate task
    const isDuplicate = todos.some(
      (t) => t.task.toLowerCase() === newTask.toLowerCase()
    );

    if (isDuplicate) {
      setError("This task already exists!");
      return;
    }

    // If valid → clear error & add
    setError("");

    setTodos([
      ...todos,
      {
        id: Date.now(),
        task: newTask,
        completed: false,
      },
    ]);

    setText("");
  };

  const handleChange = (e) => {
    setError(""); // remove error while typing
    setText(e.target.value);
  };
  const handleAddBtn = () => {
    addTask();
  };

  const handleKeyup = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };
  return (
    <section className="flex justify-center  h-screen">
      <div className="w-[400px]">
        <h1 className="text-3xl font-semibold mb-5">Your Todo</h1>
        <div className="flex items-center gap-2 mb-5 relative">
          <input
            onKeyUp={handleKeyup}
            onChange={handleChange}
            value={text}
            type="text"
            id="first_name"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder="Your taskname"
            required
          />
          {error && <p className="text-red-500 text-sm mt-1 absolute top-full left-0">{error}</p>}

          <button
            onClick={handleAddBtn}
            type="button"
            className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
          >
            Add
          </button>
        </div>

        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-medium">Count Status</h3>
          <div>
            <span>{todos.filter((el) => el.completed).length}</span>/
            <span>{todos.length}</span>
          </div>
        </div>

        {todos.length === 0 ? (
          <p className="text-center mt-10">There is no list.</p>
        ) : (
          todos.map((todo) => (
            <div
              className={`flex items-center gap-2 ${
                todo.completed && "line-through"
              }`}
              key={todo.id}
            >
              <button
                onClick={handleCheck}
                id={todo.id}
                className="group"
                type="button"
              >
                {todo.completed ? (
                  <CircleCheckBig
                    className="pointer-events-none group-active:scale-95 duration-100"
                    size={20}
                  />
                ) : (
                  <Circle
                    className="pointer-events-none group-active:scale-95 duration-100"
                    size={20}
                  />
                )}
              </button>

              {todo.task}
              <button
                onClick={handleDelete}
                id={todo.id}
                className=" group"
                type="button"
              >
                <Trash
                  className="pointer-events-none text-red-500 group-active:scale-95 duration-100"
                  size={20}
                />
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default Todo;
