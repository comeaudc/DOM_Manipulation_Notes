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

## Changing Styles with JavaScript
-   use `style` property with `=` to set nodes css stylings

## Modifying Classes with JS
-   ALL start with the `.classlist` property
-   `node.classlist.add(classname)` - adds a new class to an element node
-   `node.classlist.remove(classname)` - removes a new class from an element node
-   `node.classlist.toggle(classname)` - toggle a class on an element node
-   `node.classlist.replace(oldClass, newClass)` - replcaes a class on an element node
-    `node.classlist.contains(classname)` - returns bool if class is on element.

## Changing Attributes with JS
-   `.getAttribute` - gets a value of an attribute
-   `.setAttribute` - sets a new attribute
-   `hasAttribute` - checks to see if element has certain attribute, returns bool

## Node properties:
-   `node.innerHTML` - allows us to change a nodes inner HTML
-   `node.textContent` - allows us to change a nodes text content

## Creating Repreatable elements
-   `.createDocumentFragment()` - creates a document fragment in JS that can be added to the DOM
    -   document fragment - is an empty tag that has no parent (does not exist on the DOM)
-   `<template></template>` - allows us to create a element structure in html that does NOT appear on the DOM
    -   Can be grabbed in JS and cloned with `.cloneNode(true)` to create and populate copies to put on the DOM
## Vocab:
- HTML Collection - array like object, that provides a 'live' list of elements