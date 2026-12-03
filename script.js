(() => {
  const config = window.siteConfig;
  if (!config) return;

  function getHttpsUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password ? url : null;
    } catch {
      return null;
    }
  }

  function getFormUrl(value) {
    const url = getHttpsUrl(value);
    if (!url) return "";
    if (url.hostname === "forms.gle" && /^\/[\w-]+\/?$/.test(url.pathname)) return url.href;
    if (url.hostname === "docs.google.com" && /^\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?[\w-]+\/viewform\/?$/.test(url.pathname)) return url.href;
    return "";
  }

  const projectName = config.projectName?.trim();
  if (projectName) {
    document.querySelectorAll("[data-project]").forEach((element) => { element.textContent = projectName; });
    document.title = [document.body.dataset.title, projectName].filter(Boolean).join(" | ");
  }

  const researcherForm = getFormUrl(config.researcherFormUrl);
  const hostForm = getFormUrl(config.hostFormUrl);
  for (const [role, url] of [["researcher", researcherForm], ["host", hostForm]]) {
    if (!url) continue;
    document.querySelectorAll(`[data-form="${role}"]`).forEach((link) => { link.href = url; });
    const pending = document.querySelector(`[data-pending="${role}"]`);
    if (pending) pending.hidden = true;
  }

  const email = config.contactEmail?.trim();
  const hasEmail = email && /^[a-z\d.!_+-]+@[a-z\d-]+(?:\.[a-z\d-]+)+$/i.test(email);
  if (hasEmail) {
    document.querySelectorAll("[data-contact]").forEach((link) => {
      link.href = `mailto:${email}`;
      link.textContent = email;
      link.hidden = false;
    });
    document.querySelectorAll("[data-intake-email]").forEach((link) => {
      link.href = `mailto:${email}?subject=${encodeURIComponent(link.dataset.intakeEmail)}`;
      link.hidden = false;
    });
    const status = document.getElementById("email-status");
    if (status) status.hidden = false;
  }

  const repository = getHttpsUrl(config.githubRepositoryUrl);
  if (repository?.hostname === "github.com" && /^\/[\w.-]+\/[\w.-]+\/?$/.test(repository.pathname)) {
    document.querySelectorAll("[data-repository]").forEach((link) => {
      link.href = repository.href;
      link.hidden = false;
    });
  }
})();
