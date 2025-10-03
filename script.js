document.addEventListener("DOMContentLoaded", () => {
  const screens = document.querySelectorAll(".screen");
  let current = 0;

  function showNext() {
    screens[current].classList.add("hidden");
    current++;
    if (current < screens.length) {
      screens[current].classList.remove("hidden");

      if (screens[current].id === "agradecimientos") {
        const mensajes = document.querySelectorAll("#mensajes p");
        mensajes.forEach((msg, i) => {
          msg.style.animationDelay = `${i * 2.5}s`; // más tiempo entre párrafos
        });
      }

      if (screens[current].id === "galeria") {
        const cards = document.querySelectorAll(".card");
        cards.forEach((card, i) => {
          setTimeout(() => card.classList.add("show"), i * 700);
        });
      }

      setTimeout(showNext, 13000); // 13s por sección
    }
  }

  setTimeout(showNext, 9000); // Intro dura 9s
});
