const messageInput = document.querySelector("#message-input"); //textarea
const characterCount = document.querySelector("#character-count"); //Character: 0
const remainingCount = document.querySelector("#remaining-count"); //Remaining: 100
const warningMessage = document.querySelector("#warning-message"); //empty warning paragraph

const maxCharacter = 100; //character limit

//function updateCharacterCount()
function updateCharacterCount() {
  let message = messageInput.value;

  let count = message.length;
  let remaining = maxCharacter - count;

  characterCount.textContent = `Character: ${count}`;
  remainingCount.textContent = `Remaining: ${remaining}`;

  //show warning when limit is exceeded
  if (count > maxCharacter) {
    warningMessage.textContent = "You have reached the character limit.";
    warningMessage.classList.add("warning");
    remainingCount.classList.add("warning");
  } else {
    warningMessage.textContent = "";
    warningMessage.classList.remove("warning");
    remainingCount.classList.remove("warning");
  }
}

//make update while typing
messageInput.addEventListener("input", function () {
  updateCharacterCount();
});
//shorter version
//messageInput.addEventListener("input",updateCharacterCount);
