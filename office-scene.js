// The original photo is 1774 by 887. A shared camera plane keeps the
// wall-aligned lettering registered to the photograph at every viewport size.
(() => {
  const W = 1774, H = 887;
  for (const view of document.querySelectorAll(".office-visual")) {
    const plane = view.querySelector(".office-photo-plane");
    if (!plane) continue;
    const hero = view.parentElement.classList.contains("corporate-hero");
    const fit = () => {
      const width = view.clientWidth, height = view.clientHeight;
      if (!width || !height) return;
      const scale = Math.max(width / W, height / H);
      const mobile = hero && window.matchMedia("(max-width: 600px)").matches;
      const px = mobile ? 0.8 : 0.5;
      const py = hero ? (mobile ? 0.5 : 0.42) : 0.4;
      const x = (width - W * scale) * px, y = (height - H * scale) * py;
      plane.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
      plane.style.visibility = "visible";
    };
    fit();
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(view);
    window.addEventListener("resize", fit, { passive: true });
  }
})();
