const buttons = document.querySelectorAll("[data-endpoint]");

const escapeHtml = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );

const showLoader = (container) => {
  container.innerHTML = `
    <div class="loader-wrap">
      <span class="loader" aria-hidden="true"></span>
      <p>Cargando datos...</p>
    </div>
  `;
};

const showError = (container, message) => {
  container.innerHTML = `
    <div class="error-message" role="alert">
      <strong>No pudimos cargar los datos.</strong>
      <span>${escapeHtml(message)}</span>
    </div>
  `;
};

const renderFrases = (frases) =>
  frases
    .map(
      ({ texto, autor }) => `
        <article class="quote-card">
          <span class="quote-mark" aria-hidden="true">&ldquo;</span>
          <blockquote>${escapeHtml(texto)}</blockquote>
          <p>&mdash; ${escapeHtml(autor)}</p>
        </article>
      `,
    )
    .join("");

const renderUsuarios = (usuarios) =>
  usuarios
    .map(
      ({ nombre, email, rol }) => `
        <article class="user-card">
          <div class="avatar" aria-hidden="true">${escapeHtml(String(nombre).charAt(0))}</div>
          <div>
            <h3>${escapeHtml(nombre)}</h3>
            <p>${escapeHtml(rol)}</p>
            <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>
          </div>
        </article>
      `,
    )
    .join("");

const loadData = async (button) => {
  const { endpoint, target } = button.dataset;
  const container = document.getElementById(target);

  if (!container) {
    return;
  }

  showLoader(container);
  container.setAttribute("aria-busy", "true");
  button.disabled = true;

  try {
    const response = await fetch(endpoint, {
      headers: { Accept: "application/json" },
    });

    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error(`El servidor respondió ${response.status} sin datos válidos.`);
    }

    if (!response.ok || !result.ok) {
      throw new Error(result.mensaje || `Error HTTP ${response.status}`);
    }

    const items = Array.isArray(result.data) ? result.data : [];
    if (items.length === 0) {
      container.innerHTML = '<p class="empty-state">No hay datos para mostrar.</p>';
      return;
    }

    container.innerHTML =
      target === "frases" ? renderFrases(items) : renderUsuarios(items);
  } catch (error) {
    const message =
      error instanceof TypeError
        ? "Revisa tu conexión e intenta de nuevo."
        : error.message || "Error inesperado.";
    showError(container, message);
  } finally {
    container.setAttribute("aria-busy", "false");
    button.disabled = false;
  }
};

buttons.forEach((button) => {
  button.addEventListener("click", () => loadData(button));
});
