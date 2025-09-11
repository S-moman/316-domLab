// Caching DOM Elements
const cList = document.getElementById("commentList");
const cInput = document.getElementById("commentInput");
const cBtn = document.getElementById("addCommentBtn");

// The function to handle adding new comments.
function addComment() {
    console.log(event);
  const newComment = cInput.value;

  // This wasn't in the instructions, but
  // we added a guard against empty comments:
  if (newComment === "") return;

  cList.appendChild(document.createElement("li")).textContent = newComment;
  cInput.value = "";
  cInput.focus();
}


cList.addEventListener("click", (e) => {
  // Using the event object's "target" property
  // to apply styling to the *actual* element
  // that fired the event!
  if (e.target.nodeName === "LI") {
  e.target.classList.toggle("strikethrough");
  }
});

// Register the event listener.
cBtn.addEventListener("click", addComment);

// cBtn.removeEventListener("click", addComment)

document.addEventListener('keypress', (e) =>  {
    console.log(e.charCode)
})