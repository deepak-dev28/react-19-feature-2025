export function getAllUsersFromLocalStorage() {
  return JSON.parse(localStorage.getItem("user-logins") || "[]");
}
