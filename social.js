 const buttons = document.querySelectorAll(".faq-btn");

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const panel = btn.nextElementSibling;
          const symbol = btn.querySelector(".symbol");

          
          if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
            symbol.textContent = "+";
          } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
            symbol.textContent = "−";
          }
        });
      });