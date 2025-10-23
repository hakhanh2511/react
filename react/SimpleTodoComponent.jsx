import React, { useState, useEffect } from "react";



export default function SimpleTodo() {
    const [todos, setTodos] = useState(() => {
        try {
            const raw = localStorage.getItem("simple_todos_v1");
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    });
    const [text, setText] = useState("");

    useEffect(() => {
        localStorage.setItem("simple_todos_v1", JSON.stringify(todos));
    }, [todos]);

    function addTodo(e) {
        e.preventDefault();
        const trimmed = text.trim();
        if (!trimmed) return;
        setTodos((t) => [
            { id: Date.now(), text: trimmed, done: false },
            ...t,
        ]);
        setText("");
    }

    function toggleDone(id) {
        setTodos((t) => t.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
    }

    function removeTodo(id) {
        setTodos((t) => t.filter((item) => item.id !== id));
    }

    function clearCompleted() {
        setTodos((t) => t.filter((item) => !item.done));
    }

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg">
            <h1 className="text-2xl font-bold mb-4 text-center">Simple Todo</h1>

            <form onSubmit={addTodo} className="flex gap-2 mb-4">
                <input
                    className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    placeholder="Viết việc cần làm..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700" type="submit">
                    Thêm
                </button>
            </form>

            <div className="space-y-2">
                {todos.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center">Chưa có việc nào — thêm thử đi!</p>
                ) : (
                    todos.map((todo) => (
                        <div key={todo.id} className="flex items-center justify-between bg-gray-50 p-2 rounded-lg">
                            <label className="flex items-center gap-3">
                                <input type="checkbox" checked={todo.done} onChange={() => toggleDone(todo.id)} />
                                <span className={todo.done ? "line-through text-gray-400" : ""}>{todo.text}</span>
                            </label>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => removeTodo(todo.id)}
                                    className="text-sm px-2 py-1 border rounded-md hover:bg-red-50"
                                >
                                    Xóa
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="mt-4 flex justify-between items-center">
                <small className="text-gray-500">Tổng: {todos.length}</small>
                <div className="flex gap-2">
                    <button
                        onClick={clearCompleted}
                        className="text-sm px-3 py-1 border rounded-md hover:bg-gray-100"
                        disabled={!todos.some((t) => t.done)}
                    >
                        Xóa hoàn thành
                    </button>
                </div>
            </div>
        </div>
    );
}
