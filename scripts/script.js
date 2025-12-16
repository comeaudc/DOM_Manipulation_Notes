// Getting Elements using .getElementById()
// saved element into a variable
let input = document.getElementById("todo");
let list = document.querySelector("ul");
let button = document.querySelector("button");

// button.setAttribute('disabled', true)

button.addEventListener("click", createTodo);

// button.classList.add("active");

function createTodo() {
  let text = input.value;

  input.value = "";

  let newTodo = document.createElement("li");
  newTodo.textContent = text;

  console.log(button.classList.contains("active"))

  list.appendChild(newTodo);
}
