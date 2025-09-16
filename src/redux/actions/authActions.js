export const login = (username, password) => (dispatch, getState) => {
  dispatch({ type: "LOGIN_REQUEST" });

  const { users } = getState().users;
  const foundUser = users.find(
    (u) => u.username === username && u.password === password
  );

  if (foundUser) {
    dispatch({ type: "LOGIN_SUCCESS", payload: foundUser });
  } else {
    dispatch({ type: "LOGIN_FAILURE", payload: "Invalid credentials" });
  }
};

export const logout = () => ({ type: "LOGOUT" });
