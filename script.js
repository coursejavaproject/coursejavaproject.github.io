document.addEventListener("DOMContentLoaded", () => {
  const loadContent = async (elementId, url) => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Error al cargar el archivo: ${url}`);
      }
      const html = await response.text();
      document.getElementById(elementId).innerHTML = html;
    } catch (error) {
      console.error(error);
    }
  };

  loadContent("header-container", "header.html");
  loadContent("menu-container", "menu.html");
  loadContent("footer-container", "footer.html");

  const handleMenuClick = () => {
    const menuLinks = document.querySelectorAll("#menu-container a");
    menuLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const targetUrl = event.target.getAttribute("href");
        loadContent("content-container", targetUrl);
      });
    });
  };

  loadContent("content-container", "inicio.html").then(handleMenuClick);
});
