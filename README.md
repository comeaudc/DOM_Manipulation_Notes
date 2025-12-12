# The DOM

## Steps to setting up JS with html
1.  In head of html, use `<script></script>`
2.  Include `defer` keyword to make html wait/defer the running of script
3.  Include `src="relative_path"` attribute with relative path
-  `<script defer src="relative_path_to_script.js"></script>`


## Document Methods:
-   `document.getElementById()` - method that grabs a single html element from DOM by Id
-   `document.getElementsByName()` - method grabs elements by name, always returns a list []
-   `document.getElementsByTagName()` - html collection returned
-   `document.getElementsByClassName()` - html collection returned
-   `document.querySelector()` - method grabs html element using any possible selector (element, class, id, ect)
-   `document.querySelectorAll()` - method grabs all elements using any selector

## Manipulation Methods:
-   `document.createElement('element')` - creates and element
-   `conatiner.appendChild(childeNode)` - add elements to the END of a container
-   `container.prepend(childNode)` - adds element to the beginning of container
-   `container.insertBefore(whereToInsert, newNode)` - insert node within a list
-   `container.removeChild()` - remove child node
-   `container.replaceChild()` - replace child node

## Node properties:
-   `node.innerHTML` - allows us to change a nodes inner HTML
-   `node.textContent` - allows us to change a nodes text content

## Vocab:
- HTML Collection - array like object, that provides a 'live' list of elements