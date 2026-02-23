// Slide Engine - no external dependencies
(function () {
  "use strict";

  var slides = [];
  var currentIndex = 0;

  // Global function to register slides
  window.addSlide = function (html) {
    slides.push(html);
  };

  document.addEventListener("DOMContentLoaded", function () {
    var container = document.getElementById("slide-container");
    var nav = document.getElementById("slide-nav");
    var progressBar = document.getElementById("progress-bar");

    // Build DOM for each slide
    slides.forEach(function (html, i) {
      var div = document.createElement("div");
      div.className = "slide" + (i === 0 ? " active" : "");
      div.innerHTML = html;
      div.setAttribute("data-index", i);
      container.appendChild(div);
    });

    function updateNav() {
      nav.textContent = (currentIndex + 1) + " / " + slides.length;
      progressBar.style.width =
        ((currentIndex + 1) / slides.length) * 100 + "%";
    }

    function goTo(index) {
      if (index < 0 || index >= slides.length || index === currentIndex) return;

      var allSlides = container.querySelectorAll(".slide");
      var prev = allSlides[currentIndex];
      var next = allSlides[index];

      // Determine direction
      var goingForward = index > currentIndex;

      // Remove previous transition classes
      prev.classList.remove("active", "exit-left");
      next.classList.remove("active", "exit-left");

      if (goingForward) {
        prev.classList.add("exit-left");
      }
      // For backward: default (translateX(40px) + opacity 0) works fine

      // Force reflow so the "next" slide starts from its entry position
      void next.offsetWidth;

      next.classList.add("active");

      currentIndex = index;
      updateNav();
    }

    // Keyboard navigation
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        goTo(currentIndex + 1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        goTo(currentIndex - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        goTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goTo(slides.length - 1);
      }
    });

    // Touch support
    var touchStartX = 0;
    document.addEventListener("touchstart", function (e) {
      touchStartX = e.changedTouches[0].screenX;
    });
    document.addEventListener("touchend", function (e) {
      var diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 50) {
        if (diff < 0) goTo(currentIndex + 1);
        else goTo(currentIndex - 1);
      }
    });

    updateNav();
  });
})();
