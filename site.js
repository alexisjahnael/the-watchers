// The Watchers - quiz and copy button

let score = 0;
let answered = 0;

// runs when someone clicks a quiz answer
function checkAnswer(button, isRight) {
  let question = button.parentElement;
  let buttons = question.querySelectorAll("button");

  // stop people from answering twice
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
  }

  if (isRight) {
    button.classList.add("right");
    score = score + 1;
  } else {
    button.classList.add("wrong");
  }

  // show the fact under the question
  question.querySelector(".answer").style.display = "block";

  // show the score after all 5 questions
  answered = answered + 1;
  if (answered == 5) {
    document.getElementById("score").textContent = score + "/5";
    document.getElementById("score-box").style.display = "block";
  }
}

// copies the sample email on the Take Action page
function copyEmail() {
  let text = document.getElementById("email").innerText;
  navigator.clipboard.writeText(text);
  document.getElementById("copy-message").textContent = "Copied! Paste it into an email and add your name.";
}
