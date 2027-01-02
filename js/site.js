(function () {
  const page = document.body.dataset.page;
  const header = document.querySelector("header.site .wrap");
  if (header && !header.querySelector("nav")) {
    header.innerHTML =
      '<a class="brand" href="index.html">JUBAL AUDIO</a>' +
      '<nav>' +
      '<a data-page="free" href="free.html">Free</a>' +
      '<a data-page="install" href="install.html">Install</a>' +
      "</nav>";
  }
  document.querySelectorAll("header.site nav a").forEach(function (link) {
    if (link.dataset.page === page) link.setAttribute("aria-current", "page");
  });
  const footer = document.querySelector("footer.site .wrap");
  if (footer && !footer.textContent.trim()) {
    footer.innerHTML =
      '<nav>' +
      '<a href="changelog.html">Changelog</a>' +
      '<a href="credits.html">Credits</a>' +
      '<a href="contact.html">Contact</a>' +
      '<a href="eula.html">Licence</a>' +
      "</nav>";
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".shot video").forEach(function (video) {
    video.muted = true;
    video.playsInline = true;
    if (reduce) {
      video.removeAttribute("autoplay");
      video.pause();
    } else {
      video.play().catch(function () {});
    }
  });
})();
