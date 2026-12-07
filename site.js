// Mobile menu toggle
document.addEventListener("DOMContentLoaded", function () {
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Copy the sample email on the Take Action page
  var copyBtn = document.getElementById("copy-letter");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = document.getElementById("letter").innerText;
      var done = document.getElementById("copied");
      navigator.clipboard.writeText(text).then(function () {
        done.textContent = "Copied. Paste it into an email and add your name.";
      }, function () {
        done.textContent = "Couldn't copy automatically. Select the text and copy it.";
      });
    });
  }
});

// "Are you being watched?" quiz
document.addEventListener("DOMContentLoaded", function () {
  var qs = document.querySelectorAll(".q");
  if (!qs.length) return;
  var answered = 0, right = 0;
  qs.forEach(function (q) {
    var correct = parseInt(q.getAttribute("data-answer"), 10);
    var btns = q.querySelectorAll(".opts button");
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () {
        btns.forEach(function (x) { x.disabled = true; });
        btns[correct].classList.add("right");
        var verdict = q.querySelector(".verdict");
        if (i === correct) { right++; verdict.textContent = "You got it!"; }
        else { b.classList.add("wrong"); verdict.textContent = "Not quite."; }
        q.querySelector(".reveal").classList.add("show");
        answered++;
        if (answered === qs.length) {
          document.getElementById("score").textContent = right + "/" + qs.length;
          document.getElementById("score-box").classList.add("show");
        }
      });
    });
  });
});
