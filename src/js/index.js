// login
const check = document.querySelector('[type="checkbox"');
const pass = document.getElementById("password-input");

check.addEventListener("change", () => {
  pass.type === "password" ? (pass.type = "text") : (pass.type = "password");
});
