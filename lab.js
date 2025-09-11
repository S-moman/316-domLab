// ALB 316.1.1 - DOM Manipulation (Part One)
// Part 1: Getting Started
// Menu data structure
var menuLinks = [
  { text: 'about', href: '/about' },
  { text: 'catalog', href: '/catalog' },
  { text: 'orders', href: '/orders' },
  { text: 'account', href: '/account' },
];

// const mainEl = document.querySelector('main')

// console.log(mainEl)
// const mainEl = document.createElement("main");
// mainEl.style.backgroundColor = "#4a4e4d";
// document.body.appendChild(mainEl);
// const tag = document.createElement('h1')
// mainEl.appendChild(tag)
// mainEl.innerHTML = 'DOM Manipulation'


// console.log(document.qu)



const mainEl = document.querySelector('main');
mainEl.style.backgroundColor = 'var(--main-bg)';
const heading = document.createElement("h1");
const headingtitle = document.createTextNode("DOM Manipulation");
heading.appendChild(headingtitle);
// heading.style.color = 'var(--top-menu-bg)';
mainEl.appendChild(heading);
mainEl.classList.add('flex-ctr')

document.body.appendChild(mainEl);

// Part 2: Creating a Menu Bar

const navBar = document.getElementById('top-menu')
navBar.style.height = '100%'
navBar.style.backgroundColor = 'var(--top-menu-bg)';
navBar.classList.add('flex-around')

console.log(navBar);

// Part 3: Adding Menu Buttons

for (const { text, href } of menuLinks) {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = text;
  navBar.appendChild(a);
}
// Part 4: Adding Interactivity

// // ALB 316.1.1 - DOM Manipulation (Part Two)

const subMenuEl = document.getElementById("sub-menu");
subMenuEl.style.height = "100%";
subMenuEl.style.backgroundColor = "var(--sub-menu-bg)"
subMenuEl.classList.add("flex-around");
subMenuEl.style.position = "absolute"
subMenuEl.style.top = "0";