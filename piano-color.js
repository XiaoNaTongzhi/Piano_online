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

  // Кнопка «Добавить цвет» — добавляется в тулбар динамически,
  // чтобы HTML приложений не менялся
  const toolbar = document.querySelector(".toolbar");
  if (!toolbar) return;

  const colorBtn = document.createElement("button");
  colorBtn.id = "toggleColor";
  colorBtn.textContent = "Добавить цвет";
  toolbar.appendChild(colorBtn);

  let colorOn = false;

  colorBtn.addEventListener("click", () => {
    colorOn = !colorOn;
    colorBtn.textContent = colorOn ? "Убрать цвет" : "Добавить цвет";
    colorBtn.classList.toggle("active-mode", colorOn);
    document.querySelectorAll(".key").forEach(el => {
      const tone = toneClass(el.dataset.note);
      if (colorOn && tone) el.classList.add(tone);
      else el.classList.remove("tone-a", "tone-b", "marked");
    });
  });

  // Правый клик — переключить «насыщенный» цвет.
  // Слушаем на document, чтобы не зависеть от момента отрисовки клавиш.
  document.addEventListener("contextmenu", (e) => {
    const key = e.target.closest(".key");
    if (!key) return;
    if (!colorOn) return;
    e.preventDefault();
    key.classList.toggle("marked");
  });

  // Правый клик на пустом месте — не мешаем стандартному меню
})();
