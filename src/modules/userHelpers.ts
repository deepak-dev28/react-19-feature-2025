export function getUsers() {
  return JSON.parse(localStorage.getItem("user-logins") || "[]");
}
