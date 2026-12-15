(function () {
  let markMode = false;

  function setMarkMode(on) {
    markMode = on;
    const btn = document.getElementById("toggleBrush");
    if (btn) btn.classList.toggle("active", on);
  }

  // Клик по кисточке — переключаем режим.
  // Делегирование на document: работает, даже если кнопка создана позже.
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#toggleBrush");
    if (!btn) return;
    setMarkMode(!markMode);
  });

  window.addEventListener("brush:reset", () => setMarkMode(false));

  // В режиме «Выделение» обычный клик по клавише не играет,
  // а переключает «насыщенный» цвет.
  document.addEventListener("pointerdown", (e) => {
    if (!markMode) return;
    const key = e.target.closest(".key");
    if (!key) return;
    e.preventDefault();
    e.stopPropagation();
    key.classList.toggle("marked");
  }, true);

  document.addEventListener("pointerup", (e) => {
    if (!markMode) return;
    const key = e.target.closest(".key");
    if (!key) return;
    e.preventDefault();
    e.stopPropagation();
  }, true);
})();
