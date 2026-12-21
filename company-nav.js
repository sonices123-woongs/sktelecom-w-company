// Keep company subsections addressable by URL hash, including the existing organization link.
(() => {
  const nav = document.querySelector(".company-subnav");
  const panels = [...document.querySelectorAll(".company-panel")];
  const layout = document.querySelector("#company-content");
  if (!nav || !panels.length || !layout) return;
  const links = [...nav.querySelectorAll("a")];
  const getPanel = () => panels.find(p => "#" + p.id === location.hash) || panels[0];
  const activate = (panel, scroll = false) => {
    for (const item of panels) item.hidden = item !== panel;
    for (const link of links) {
      const active = link.getAttribute("href") === "#" + panel.id;
      link.classList.toggle("is-current", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    if (scroll) layout.scrollIntoView({block:"start",behavior:"auto"});
  };
  activate(getPanel());
  if (location.hash && panels.some(p => "#" + p.id === location.hash)) requestAnimationFrame(() => layout.scrollIntoView({block:"start"}));
  for (const link of links) link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const panel = panels.find(p => "#" + p.id === link.getAttribute("href"));
    if (!panel) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    activate(panel,true);
  });
  window.addEventListener("popstate", () => activate(getPanel(),true));
  window.addEventListener("hashchange", () => activate(getPanel(),true));
})();
