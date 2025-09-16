// // store.js

// import { createStore } from "redux";
// import counterReducer from "./reducers/counter";

// const store = createStore(counterReducer);

// export default store;

import { createStore, combineReducers, applyMiddleware } from "redux";
import thunk from "redux-thunk";
import { authReducer } from "./reducers/authReducer";
import { usersReducer } from "./reducers/usersReducer";
import { postsReducer } from "./reducers/postsReducer";

const rootReducer = combineReducers({
  auth: authReducer,
  users: usersReducer,
  posts: postsReducer,
});

export const store = createStore(rootReducer, applyMiddleware(thunk));
