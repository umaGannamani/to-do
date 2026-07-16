const API_URL="https://dummyjson.com/todos";

export const fetchTodos = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error("Failed to fetch todos");
    }
    const data = await response.json();
    return data.todos;
};