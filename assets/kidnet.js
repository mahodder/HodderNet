/* ============ HodderNet shared quiz engine ============ */
(function () {
  document.querySelectorAll("[data-quiz]").forEach(function (quiz) {
    var scoreEl = quiz.parentElement.querySelector("[data-score]");
    var items = quiz.querySelectorAll(".quiz-item");
    var total = items.length;
    var answered = 0;
    var correct = 0;

    function updateScore() {
      if (!scoreEl) return;
      if (answered === total) {
        var msg = "You got " + correct + " out of " + total + "! ";
        if (correct === total) msg += "🌟 Perfect score! 🌟";
        else if (correct >= total - 1) msg += "Great job!";
        else msg += "Have another go — try again!";
        scoreEl.textContent = msg;
      } else {
        scoreEl.textContent = "Score so far: " + correct + " / " + total;
      }
    }

    quiz.querySelectorAll(".quiz-item").forEach(function (item) {
      var opts = item.querySelectorAll(".quiz-opt");
      opts.forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (item.dataset.done === "1") return;
          item.dataset.done = "1";
          answered++;
          if (btn.hasAttribute("data-correct")) {
            btn.classList.add("correct");
            correct++;
          } else {
            btn.classList.add("wrong");
            opts.forEach(function (o) {
              if (o.hasAttribute("data-correct")) o.classList.add("correct");
            });
          }
          updateScore();
        });
      });
    });
    updateScore();
  });
})();