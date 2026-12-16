const header = document.querySelector(".site-header");

header.innerHTML = `
  <h1>killcorin2</h1>
  <nav class="page-links" aria-label="Site navigation">
    <a href="./index.html">home</a>
    <a href="./vfx.html">vfx gallery</a>
    <a href="./kits.html">sound kits</a>
    <a href="./contact.html">contact</a>
  </nav>
`;

header.querySelector(`[href="./${header.dataset.page}.html"]`).setAttribute("aria-current", "page");
