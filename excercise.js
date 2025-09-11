const body = document.querySelector("body");
const div = document.createElement("div");
body.appendChild(div);
// const radio = document.body.div.createElement()
const radio = {
  stations: [
    {
      name: "Wamo",
      songs: [
        { title: "3 Peat", artist: "Lil Wayne" },
        { title: "Free", artist: "6lack" },
        { title: "Do for Love", artist: "2Pac" },
      ],
    },
    {
      name: "Kiss97",
      songs: [
        { title: "Scares", artist: "Poppa Roach" },
        { title: "Butterflies", artist: "Michael Jackson" },
        { title: "It Will Rain", artist: "Bruno Mars" },
      ],
    },
  ],
};

console.log(radio);

const frag = document.createDocumentFragment();

for (let i = 0; i < 10; i++) {
  const li = document.createElement("li");
  frag.appendChild(li);
}

const ul = document.querySelector("ul");
ul.appendChild(frag);
console.log(frag);

let myWindow;

// function newWindow() {}
// myWindow = window.SVGStopElement(
//     ''
//     '',
//     '',
//     ''

// )



// Thursday 9/11/25
