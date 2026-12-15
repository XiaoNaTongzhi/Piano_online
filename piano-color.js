(function () {
  // Классы высот по чётности полутона:
  // tone-a: C, D, E, F#, G#, A#
  // tone-b: C#, D#, F, G, A, B
  const TONE_A = new Set(["C", "D", "E", "F#", "G#", "A#"]);
  const TONE_B = new Set(["C#", "D#", "F", "G", "A", "B"]);

  function pitchClass(note) { return note.replace(/\d+$/, ""); }
  function toneClass(note) {
    const pc = pitchClass(note);
    if (TONE_A.has(pc)) return "tone-a";
    if (TONE_B.has(pc)) return "tone-b";
    return "";
  }

  const colorBtn = document.getElementById("toggleColor");
  if (!colorBtn) return;

  let colorOn = false;
  let brushBtn = null;

  const BRUSH_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/>
      <path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/>
      <path d="M14.5 17.5 4.5 15"/>
    </svg>`;

  function createBrushButton() {
    const toolbar = colorBtn.parentElement;
    const btn = document.createElement("button");
    btn.id = "toggleBrush";
    btn.type = "button";
    btn.title = "Выделение";
    btn.setAttribute("aria-label", "Выделение");
    btn.innerHTML = BRUSH_SVG;
    toolbar.appendChild(btn);
    brushBtn = btn;
    window.__brushBtn = btn;
    window.dispatchEvent(new CustomEvent("brush:ready", { detail: btn }));
    return btn;
  }

  function removeBrushButton() {
    if (brushBtn) {
      brushBtn.remove();
      brushBtn = null;
      window.__brushBtn = null;
    }
  }

  colorBtn.addEventListener("click", () => {
    colorOn = !colorOn;
    colorBtn.textContent = colorOn ? "Убрать цвет" : "Добавить цвет";
    colorBtn.classList.toggle("active", colorOn);

    if (colorOn) {
      createBrushButton();
      document.querySelectorAll(".key").forEach(el => {
        const tone = toneClass(el.dataset.note);
        if (tone) el.classList.add(tone);
      });
    } else {
      removeBrushButton();
      document.querySelectorAll(".key").forEach(el => {
        el.classList.remove("tone-a", "tone-b", "marked");
      });
      window.dispatchEvent(new CustomEvent("brush:reset"));
    }
  });

  document.addEventListener("contextmenu", (e) => {
    const key = e.target.closest(".key");
    if (!key || !colorOn) return;
    e.preventDefault();
    key.classList.toggle("marked");
  });
})();
