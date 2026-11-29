/**
 * Shared behaviour for every <form data-form> (contact page, accountcheck):
 * validation, honeypot, Turnstile (loaded when the form comes near the screen), POST to /api/contact.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Belgian (04xx) or Dutch (06) mobile number, with or without country code. */
const PHONE = /^(?:(?:\+|00)32|0)4\d{8}$|^(?:(?:\+|00)31|0)6\d{8}$/;
const isPhone = (v: string) => PHONE.test(v.replace(/[\s.\-()/]/g, ''));

let turnstileRequested = false;
function loadTurnstile() {
  if (turnstileRequested) return;
  turnstileRequested = true;
  const s = document.createElement('script');
  s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
  s.async = true;
  document.head.appendChild(s);
}

type Field = HTMLInputElement | HTMLTextAreaElement;

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-form]')) {
  const msgs = JSON.parse(form.dataset.msgs || '{}') as Record<string, string>;
  const box = form.querySelector<HTMLElement>('[data-turnstile]');
  const off = form.id ? document.querySelector<HTMLElement>(`[data-form-off="${form.id}"]`) : null;

  if (!box?.dataset.sitekey) {
    form.hidden = true;
    if (off) off.hidden = false;
    continue;
  }
  new IntersectionObserver(
    (entries, io) => entries.some((e) => e.isIntersecting) && (loadTurnstile(), io.disconnect()),
    { rootMargin: '800px 0px' },
  ).observe(form);

  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const success = form.querySelector<HTMLElement>('[data-success]')!;

  const setErr = (input: Field, msg: string) => {
    const err = form.querySelector<HTMLElement>(`#${input.id}-err`);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (!err) return;
    err.textContent = msg;
    err.hidden = !msg;
    if (msg) input.setAttribute('aria-describedby', err.id);
    else input.removeAttribute('aria-describedby');
  };
  const validate = () => {
    let first: Field | null = null;
    for (const el of form.querySelectorAll<Field>('[required]')) {
      const v = el.value.trim();
      let msg = '';
      if (!v) msg = msgs.required;
      else if (el.dataset.validate === 'email' && !EMAIL.test(v)) msg = msgs.email;
      else if (el.dataset.validate === 'contact' && !EMAIL.test(v) && !isPhone(v)) msg = msgs.contact;
      setErr(el, msg);
      if (msg && !first) first = el;
    }
    return first;
  };
  form.querySelectorAll<Field>('[required]').forEach((el) =>
    el.addEventListener('blur', () => el.getAttribute('aria-invalid') === 'true' && validate()),
  );

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.hidden = true;
    const bad = validate();
    if (bad) { bad.focus(); return; }
    const fd = new FormData(form);
    const token = String(fd.get('cf-turnstile-response') || '');
    if (!token) { status.textContent = msgs.turnstile; status.hidden = false; return; }

    const body: Record<string, unknown> = { type: form.dataset.type || 'contact', token };
    for (const key of new Set(fd.keys())) {
      if (key === 'cf-turnstile-response') continue;
      const all = fd.getAll(key).map(String);
      body[key] = key === 'needs' ? all : all[0];
    }

    submit.disabled = true;
    submit.textContent = submit.dataset.sending!;
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'server');
      form.classList.add('is-sent');
      success.hidden = false;
      success.focus();
    } catch (err) {
      const code = (err as Error).message;
      status.textContent = code === 'turnstile' ? msgs.turnstile : msgs.server;
      status.hidden = false;
      (window as any).turnstile?.reset?.(box);
    } finally {
      submit.disabled = false;
      submit.textContent = submit.dataset.label!;
    }
  });
}
