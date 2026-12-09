// Sends the forms through FormSubmit (formsubmit.co), which emails them to data-email with the CV attached.
// A normal POST (not fetch) is required for attachments; FormSubmit then redirects back with ?enviado=1.
// data-endpoint overrides the destination (e.g. the FormSubmit alias that hides the address).
const MAX_FILE = 10 * 1024 * 1024; // FormSubmit limit
const SENT = 'enviado';

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-form]')) {
  const notice = form.querySelector<HTMLElement>('.form-aviso')!;
  const say = (type: 'ok' | 'error', text: string) => {
    notice.dataset.tipo = type;
    notice.textContent = text;
    notice.hidden = false;
  };

  const params = new URLSearchParams(location.search);
  if (params.get(SENT) === form.id) {
    say('ok', 'Tu mensaje se ha enviado correctamente. Te responderemos lo antes posible.');
    form.scrollIntoView({ block: 'center' });
    params.delete(SENT);
    history.replaceState(null, '', location.pathname + (params.size ? `?${params}` : '') + location.hash);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const trap = form.querySelector<HTMLInputElement>('[name="web"]');
    if (trap?.value) return; // honeypot

    const file = form.querySelector<HTMLInputElement>('input[type="file"]')?.files?.[0];
    if (file && file.size > MAX_FILE) {
      say('error', 'El archivo supera el tamaño máximo permitido (10 MB).');
      return;
    }

    const { endpoint, email, subject = 'Formulario de la web' } = form.dataset;
    const back = new URL(location.href);
    back.search = '';
    back.searchParams.set(SENT, form.id);
    back.hash = '';
    const hidden: Record<string, string> = {
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      _next: back.href,
    };
    for (const [name, value] of Object.entries(hidden)) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      form.append(input);
    }
    // Readable field names in the email; "email" keeps its name so FormSubmit sets Reply-To.
    for (const field of form.querySelectorAll<HTMLInputElement>('[name][data-label]')) {
      if (field.name !== 'email') field.name = field.dataset.label!;
    }
    for (const name of ['web', 'privacidad']) {
      const field = form.querySelector<HTMLInputElement>(`[name="${name}"]`);
      if (field) field.disabled = true;
    }

    form.querySelector<HTMLButtonElement>('[type="submit"]')!.disabled = true;
    form.action = endpoint || `https://formsubmit.co/${email}`;
    form.method = 'post';
    form.submit();
  });
}

// Coming back from the history cache would leave the renamed fields: start clean.
addEventListener('pageshow', (event) => {
  if (event.persisted) location.reload();
});
