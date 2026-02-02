export const setAuth = (token, userName) => {
  localStorage.setItem("token", token);
  localStorage.setItem("userName", userName);
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const getUserName = () => {
  return localStorage.getItem("userName");
};

export const logoutUser = () => {
  localStorage.clear();
};
