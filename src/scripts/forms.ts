// Sends forms to the configured endpoint (data-endpoint). Without one, it opens the visitor's mail app with the data.
const MAX_FILE = 25 * 1024 * 1024;

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-form]')) {
  const notice = form.querySelector<HTMLElement>('.form-aviso')!;
  const say = (type: 'ok' | 'error', text: string) => {
    notice.dataset.tipo = type;
    notice.textContent = text;
    notice.hidden = false;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    if (data.get('web')) return; // honeypot
    data.delete('web');

    const file = data.get('cv');
    if (file instanceof File && file.size > MAX_FILE) {
      say('error', 'El archivo supera el tamaño máximo permitido (25 MB).');
      return;
    }

    const { endpoint, email, subject } = form.dataset;
    if (!endpoint) {
      const lines: string[] = [];
      for (const name of new Set(data.keys())) {
        if (name === 'privacidad') continue;
        const values = data.getAll(name).map((v) => (v instanceof File ? v.name : v)).filter(Boolean);
        const label = form.querySelector<HTMLElement>(`[name="${name}"]`)?.dataset.label ?? name;
        if (values.length) lines.push(`${label}: ${values.join(', ')}`);
      }
      if (file instanceof File && file.name) lines.push('', '(Recuerda adjuntar tu CV a este correo antes de enviarlo)');
      location.href = `mailto:${email}?subject=${encodeURIComponent(subject ?? '')}&body=${encodeURIComponent(lines.join('\n'))}`;
      say('ok', 'Se ha abierto tu programa de correo con los datos. Envía el mensaje para terminar.');
      return;
    }

    const button = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
    button.disabled = true;
    try {
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      say('ok', 'Tu mensaje se ha enviado correctamente.');
    } catch {
      say('error', 'Ha ocurrido un error al enviar el formulario. Inténtalo de nuevo o escríbenos por correo.');
    } finally {
      button.disabled = false;
    }
  });
}
