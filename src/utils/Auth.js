export const loginUser = (username, password) => {
  if (username === "admin" && password === "admin123") {
    return { role: "admin" };
  }

  if (username === "user" && password === "user123") {
    return { role: "user" };
  }

  return null;
};