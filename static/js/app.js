const buttons = document.querySelectorAll("[data-endpoint]");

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
      <span>${message}</span>
    </div>
  `;
};

const renderFrases = (frases) =>
  frases
    .map(
      ({ texto, autor }) => `
        <article class="quote-card">
          <span class="quote-mark">“</span>
          <blockquote>${texto}</blockquote>
          <p>— ${autor}</p>
        </article>
      `,
    )
    .join("");

const renderUsuarios = (usuarios) =>
  usuarios
    .map(
      ({ nombre, email, rol }) => `
        <article class="user-card">
          <div class="avatar">${nombre.charAt(0)}</div>
          <div>
            <h3>${nombre}</h3>
            <p>${rol}</p>
            <a href="mailto:${email}">${email}</a>
          </div>
        </article>
      `,
    )
    .join("");

const loadData = async (button) => {
  const { endpoint, target } = button.dataset;
  const container = document.getElementById(target);

  showLoader(container);
  button.disabled = true;

  try {
    const response = await fetch(endpoint);
    const result = await response.json();

    if (!response.ok || !result.ok) {
      throw new Error(result.mensaje || `Error HTTP ${response.status}`);
    }

    container.innerHTML =
      target === "frases" ? renderFrases(result.data) : renderUsuarios(result.data);
  } catch (error) {
    showError(container, error.message);
  } finally {
    button.disabled = false;
  }
};

buttons.forEach((button) => {
  button.addEventListener("click", () => loadData(button));
});
