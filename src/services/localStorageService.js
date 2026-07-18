const STORAGE_KEY = "todos";

const normalizeTodo = (todo) => ({
    ...todo,
    todo: todo?.todo ?? todo?.title ?? ""
});

export const getTodos =() => {
    const todos = localStorage.getItem(STORAGE_KEY);
    return todos ? JSON.parse(todos).map(normalizeTodo): [];
};

export const saveTodos = (todos) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

export const deleteAllTodos =() => {
    localStorage.removeItem(STORAGE_KEY);
}