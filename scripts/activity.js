let body = document.querySelector("body");

let div1 = createElement("div");
let div2 = createElement("div");
let ol = createElement("ol");
let ul = createElement("ul");

for (let i = 0; i < 6; i++) {
  let newLi = createElement("li");
  if (i < 3) {
    ol.appendChild(newLi);
  } else {
    ul.appendChild(newLi);
  }
}

div1.appendChild(ol);
div2.appendChild(ul);

body.appendChild(div1);
body.appendChild(div2);

function createElement(el) {
    
  let newElement = document.createElement(el);

  return newElement;
}
