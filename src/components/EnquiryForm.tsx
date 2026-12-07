import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { daysFromNow, prettyDate } from '../lib/dates';

const empty = { name: '', email: '', date: '', message: '' };
export type EnquiryValues = typeof empty;
type Errors = Partial<EnquiryValues>;

interface Props {
  /** A visit needs a date. A quote or question does not. */
  needsDate?: boolean;
  messageRequired?: boolean;
  initialMessage?: string;
  submitLabel: string;
  /** Shown in the confirmation, e.g. a copy of the shortlist. */
  summary?: ReactNode;
  onSent?: () => void;
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-ui font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-ui font-medium text-rust">
          {error}
        </p>
      )}
    </div>
  );
}

export function validate(v: EnquiryValues, { needsDate, messageRequired }: Pick<Props, 'needsDate' | 'messageRequired'>, now?: Date): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'Please enter an email address like name@example.com.';
  if (needsDate && !v.date) e.date = 'Please choose a day.';
  else if (needsDate && v.date < daysFromNow(1, now)) e.date = 'Please choose a day from tomorrow onwards.';
  if (messageRequired && v.message.trim().length < 10) e.message = 'Please tell us a little more.';
  return e;
}

export function EnquiryForm({ needsDate, messageRequired, initialMessage = '', submitLabel, summary, onSent }: Props) {
  const [values, setValues] = useState<EnquiryValues>({ ...empty, message: initialMessage });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<{ values: EnquiryValues; summary: ReactNode } | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const bind = (key: keyof EnquiryValues) => ({
    id: key,
    name: key,
    className: 'field',
    value: values[key],
    'aria-invalid': !!errors[key],
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
    onChange: (e: { target: { value: string } }) => {
      const { value } = e.target;
      setValues((v) => ({ ...v, [key]: value }));
      setErrors((x) => ({ ...x, [key]: undefined }));
    },
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values, { needsDate, messageRequired });
    setErrors(found);
    const [bad] = Object.keys(found);
    if (bad) {
      form.current?.querySelector<HTMLElement>(`#${bad}`)?.focus();
      return;
    }
    // Demo only: nothing leaves the browser. Connect a form service or API here.
    setSent({ values, summary });
    onSent?.();
  };

  if (sent) {
    return (
      <div role="status" className="animate-page rounded-[3px] bg-char p-6 text-chalk sm:p-10">
        <h2 className="text-panel">Got it, {sent.values.name.trim().split(' ')[0]}</h2>
        <p className="mt-4 max-w-lg text-lead break-words text-chalk/85">
          This is a demo, so nothing has been sent. On a live site the showroom would reply to {sent.values.email}
          {needsDate ? ` to confirm ${prettyDate(sent.values.date)}` : ''}.
        </p>
        {sent.summary && <div className="mt-6 border-t border-chalk/20 pt-6">{sent.summary}</div>}
        {sent.values.message && <p className="mt-6 border-t border-chalk/20 pt-6 break-words whitespace-pre-wrap">{sent.values.message}</p>}
        <button
          type="button"
          onClick={() => {
            setValues(empty);
            setSent(null);
          }}
          className="btn btn-oak mt-8"
        >
          Start again
        </button>
      </div>
    );
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input {...bind('name')} autoComplete="name" />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input {...bind('email')} type="email" autoComplete="email" />
        </Field>
      </div>
      {needsDate && (
        <Field id="date" label="Which day suits you?" error={errors.date}>
          <input {...bind('date')} type="date" min={daysFromNow(1)} />
        </Field>
      )}
      <Field id="message" label={messageRequired ? 'Your message' : 'Anything we should know? (optional)'} error={errors.message}>
        <textarea {...bind('message')} rows={5} />
      </Field>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
        <button type="submit" className="btn btn-main min-h-14 px-8">
          {submitLabel}
        </button>
        <p className="text-sm text-umber">Demo form. Nothing you type is sent or stored.</p>
      </div>
    </form>
  );
}
