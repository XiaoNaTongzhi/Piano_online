(function () {
  let markMode = false;
  let brushBtn = null;

  function setMarkMode(on) {
    markMode = on;
    if (brushBtn) brushBtn.classList.toggle("active", on);
  }

  function attach(btn) {
    brushBtn = btn;
    btn.addEventListener("click", () => {
      setMarkMode(!markMode);
    });
  }

  if (window.__brushBtn) {
    attach(window.__brushBtn);
  } else {
    window.addEventListener("brush:ready", (e) => attach(e.detail), { once: true });
  }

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
