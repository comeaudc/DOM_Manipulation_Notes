// Getting Elements using .getElementById()
// saved element into a variable
let input = document.getElementById("todo");
let list = document.querySelector("ul");
let button = document.querySelector("button");

button.addEventListener("click", createTodo);

function createTodo() {
  let text = input.value;

  input.value = "";
  
  let newTodo = document.createElement("li");
  newTodo.textContent = text;

  list.appendChild(newTodo);
}
