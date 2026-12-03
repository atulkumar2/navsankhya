const form = document.querySelector<HTMLFormElement>('#contact-form');
if (form) initializeContactForm(form);

function initializeContactForm(form: HTMLFormElement) {
  const fieldset = form.querySelector('fieldset')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const status = form.querySelector<HTMLElement>('#contact-status')!;
  const captchaError = form.querySelector<HTMLElement>('#captcha-error')!;
  const fields = {
    name: form.querySelector<HTMLInputElement>('#contact-name')!,
    email: form.querySelector<HTMLInputElement>('#contact-email')!,
    subject: form.querySelector<HTMLSelectElement>('#contact-subject')!,
    message: form.querySelector<HTMLTextAreaElement>('#contact-message')!,
  };
  const allowedSubjects = new Set(Array.from(fields.subject.options, option => option.value).filter(Boolean));
  const honeypot = form.querySelector<HTMLInputElement>('[name="botcheck"]')!;
  const accessKey = form.dataset.accessKey!;
  let submitting = false;
  let captchaReady = false;
  let captchaUnavailable = false;
  let widgetId: string | undefined;
  type Captcha = {
    render(container: string, options: Record<string, string | (() => void)>): string;
    reset(id: string): void;
  };
  const captchaWindow = window as Window & {
    hcaptcha?: Captcha;
    loadNavsankhyaCaptcha?: () => void;
  };

  function showCaptchaError(message: string) {
    captchaError.textContent = message;
    captchaError.hidden = !message;
  }

  function captchaFailed() {
    captchaUnavailable = true;
    showCaptchaError('Spam verification could not load. Check your connection and reload the page to try again.');
  }

  function announce(message: string, error = false) {
    status.toggleAttribute('data-error', error);
    status.textContent = message;
  }

  function fieldError(field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement, message: string) {
    const error = form.querySelector<HTMLElement>(`#${field.name}-error`)!;
    error.hidden = !message;
    error.textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  for (const field of Object.values(fields)) {
    field.addEventListener('input', () => fieldError(field, ''));
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitting) return;
    announce('');
    if (!captchaUnavailable) showCaptchaError('');

    const email = fields.email.value.trim();
    const subject = fields.subject.value;
    const message = fields.message.value;
    const errors = {
      name: fields.name.value.trim() ? '' : 'Enter your name.',
      email: !email ? 'Enter your email address.' : fields.email.validity.typeMismatch ? 'Enter a valid email address.' : '',
      subject: allowedSubjects.has(subject) ? '' : 'Select a subject.',
      message: !message.trim() ? 'Enter a message.' : message.length > fields.message.maxLength ? 'Keep your message to 5,000 characters or fewer.' : '',
    };
    for (const field of Object.values(fields)) {
      fieldError(field, errors[field.name as keyof typeof errors]);
    }
    const invalidField = Object.values(fields).find(field => field.hasAttribute('aria-invalid'));
    if (invalidField) {
      invalidField.focus();
      return;
    }

    if (honeypot.checked) {
      announce('Your message could not be sent. Please reload the page and try again.', true);
      return;
    }

    const captchaResponse = new FormData(form).get('h-captcha-response');
    if (captchaUnavailable || typeof captchaResponse !== 'string' || !captchaResponse.trim()) {
      if (!captchaUnavailable) {
        showCaptchaError(captchaReady ? 'Complete the spam verification before sending.' : 'Spam verification is loading. Please try again in a moment.');
      }
      captchaError.focus();
      return;
    }

    const payload = {
      access_key: accessKey,
      name: fields.name.value.trim(),
      email,
      replyto: email,
      subject: `[Navsankhya] ${subject}`,
      message: message.trim(),
      'h-captcha-response': captchaResponse,
    };
    submitting = true;
    button.disabled = true;
    fieldset.disabled = true;
    announce('Sending your message…');
    button.textContent = 'Sending…';
    const signal = AbortSignal.timeout(15000);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        redirect: 'error',
        signal,
      });
      const result = await response.json().catch(() => null);
      if (signal.aborted) {
        announce('Sending timed out. Please wait a moment before trying again.', true);
      } else if (response.ok && result?.success === true) {
        form.reset();
        announce('Thanks for reaching out. Your message was sent.');
      } else if (typeof result?.message === 'string' && /captcha/i.test(result.message)) {
        showCaptchaError('Spam verification failed. Complete a new challenge, then try again.');
        captchaError.focus();
      } else if (response.status === 429) {
        announce('The form has reached its submission limit. Please try again later.', true);
      } else {
        announce('Your message could not be sent. Please try again later.', true);
      }
    } catch {
      announce(signal.aborted
        ? 'Sending timed out. Please wait a moment before trying again.'
        : 'A connection problem prevented sending. Check your connection and try again.', true);
    } finally {
      submitting = false;
      fieldset.disabled = false;
      button.disabled = false;
      button.textContent = 'Send Message';
      if (widgetId !== undefined) captchaWindow.hcaptcha?.reset(widgetId);
    }
  });

  fieldset.disabled = false;
  captchaWindow.loadNavsankhyaCaptcha = () => {
    try {
      widgetId = captchaWindow.hcaptcha?.render('contact-captcha', {
        sitekey: '50b2fe65-b00b-4b9e-ad62-3ba471098be2',
        size: 'compact',
        callback: () => {
          captchaUnavailable = false;
          showCaptchaError('');
        },
        'expired-callback': () => showCaptchaError('Spam verification expired. Complete it again before sending.'),
        'error-callback': () => showCaptchaError('Spam verification failed to load or complete. Try again or reload the page.'),
      });
      captchaReady = widgetId !== undefined;
      if (!captchaReady) captchaFailed();
    } catch {
      captchaFailed();
    }
  };
  const script = document.createElement('script');
  script.src = 'https://js.hcaptcha.com/1/api.js?onload=loadNavsankhyaCaptcha&render=explicit&recaptchacompat=off';
  script.async = true;
  script.addEventListener('error', captchaFailed);
  document.head.append(script);
}
