// todoReducer.js
const initialState = {
  todos: [{ id: 1, title: "Todo 1", status: false }],
};

const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TODO":
      let newId = state.todos.length
        ? state.todos[state.todos.length - 1].id + 1
        : 1;
      return {
        ...state,
        todos: [
          ...state.todos,
          { id: newId, title: action.payload, status: false },
        ],
      };

    case "TOGGLE_TODO":
      let updatedTodos = state.todos.map((todo) =>
        todo.id === action.payload ? { ...todo, status: !todo.status } : todo
      );
      return { ...state, todos: updatedTodos };

    case "DELETE_TODO":
      let filteredTodos = state.todos.filter((todo) => todo.id !== action.payload);
      return { ...state, todos: filteredTodos };

    default:
      return state;
  }
};

export default todoReducer;
