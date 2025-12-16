// // Methods that get elements FROM the DOM
// .getElementById()
// .getElementsByTagName()
// .getElementsByTag()
// .getElementsByName()
// .get ELementsByClassName()
// .querySelector()
// .querySelectorAll()



//Goes to DOM and gets body tag.
let body = document.getElementsByTagName('body');
// Create a new element for the DOM
let header = document.createElement('h1')

// textContent property allows addition of content
header.textContent = 'Hello, World!!'

//Using the style property to change CSS
header.style.backgroundColor = 'blue'
header.style.color = 'white';

// innerHTML property allows access to the HTML inside of an element.

// How can we add an element to the DOM
// .append()put at end of container
//.prepend() put at beginning of container
// .insertBefore() - put somewhere in the middle

console.log(body)
body[0].append(header);

/// 3 Types DOM Nodes:
//  Root
// Element Nodes
// text


// 3 Ways to reference dom nodes
// parent, child, sibling