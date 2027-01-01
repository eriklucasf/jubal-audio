(function () {
  const page = document.body.dataset.page;
  const header = document.querySelector("header.site .wrap");
  if (header && !header.querySelector("nav")) {
    header.innerHTML =
      '<a class="brand" href="index.html">JUBAL AUDIO</a>' +
      '<nav>' +
      '<a data-page="home" href="index.html">Home</a>' +
      '<a data-page="free" href="free.html">Jubal Free</a>' +
      '<a data-page="install" href="install.html">Install</a>' +
      '<a data-page="changelog" href="changelog.html">Changelog</a>' +
      '<a data-page="credits" href="credits.html">Credits</a>' +
      '<a data-page="contact" href="contact.html">Contact</a>' +
      "</nav>";
  }
  document.querySelectorAll("nav a").forEach(function (link) {
    if (link.dataset.page === page) link.setAttribute("aria-current", "page");
  });
  const footer = document.querySelector("footer.site .wrap");
  if (footer && !footer.textContent.trim()) {
    footer.innerHTML =
      'Jubal Audio · <a href="https://jubal.audio">jubal.audio</a> · ' +
      '<a href="credits.html">Credits</a> · <a href="eula.html">Licence</a>';
  }
})();
