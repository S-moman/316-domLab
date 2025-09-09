const div = document.createElement("div")



console.log()


for(let i = 0; i < 3; i++) {

}




const body = document.querySelector("body"); // Access the body element
const divCount = 2;
const liCount = 3;

for (let i = 0; i < divCount; i++){
    const div = document.createElement("div"); // Creating the div (must be the tag as a string)
    body.append(div); // Add the div as a child of the body
    const listType = (i === 0) ? "ol" : "ul"; // Ternary operator if it is the first div, use ol. If not, use ul
    const list = document.createElement(listType); // Create the list based on the list type
    div.appendChild(list); // Add the list as a child to the div
    for (let j = 0; j < liCount; j++){ // Use a for loop to create 3 list items (this based on liCount)
        const listItem = document.createElement("li"); // Create the list item
        list.appendChild(listItem); // Add the list item as a child of the list
    }
}

// document.body.style.backgroundColor = 'black'
// document.body.style.color = 'white'
// document.body.getAttribute()

// make an anchor element
let anchor = document.createElement("a")


anchor.setAttribute("href", "https://perscholas.org/" )
anchor.textContent = "Click Here!"


document.body.appendChild(anchor);
console.log(anchor.classlist)