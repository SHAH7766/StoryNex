import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';
import { WhatsAppLink } from '../components/WhatsAppLink';
import { packages } from '../data/content';
import { CONTACT_EMAIL, formEndpoint } from '../data/settings';

export const ContactPage: React.FC = () => {
  const [params] = useSearchParams();
  const requested = packages.find(p => p.id === params.get('package'));
  const [status, setStatus] = useState<'editing' | 'sending' | 'failed' | 'sent' | 'email'>('editing');
  const [trap, setTrap] = useState('');
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    brand: '',
    website: '',
    package: requested?.id ?? 'starter',
    notes: '',
  });

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [key]: e.target.value });

  const chosen = packages.find(p => p.id === form.package);
  const subject = `New project: ${form.brand}`;
  const brief = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Brand: ${form.brand}`,
    `Website: ${form.website || 'Not given'}`,
    `Package: ${chosen?.name} (${chosen?.price} ${chosen?.unit})`,
    '',
    form.notes,
  ].join('\r\n');
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;

  const openEmail = () => {
    window.location.href = mailto;
    setStatus('email');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!formEndpoint) {
      openEmail();
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, package: chosen?.name, _subject: subject, _gotcha: trap }),
        // Don't leave people waiting on a stuck connection.
        signal: AbortSignal.timeout(15_000),
      });
      setStatus(res.ok ? 'sent' : 'failed');
    } catch {
      setStatus('failed');
    }
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const label = 'mb-2 block font-semibold';

  return (
    <>
      <section className="py-6 md:py-14">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:grid-rows-[auto_1fr] lg:gap-x-16">
          <div className="rounded-card bg-lime p-6 md:p-8">
            <h1 className="text-4xl leading-[1.05] md:text-5xl">
              Tell us about <span className="cap">your product</span>
            </h1>
            <p className="mt-4 text-lg leading-relaxed">
              We’ll reply within 24 hours with creators who fit and a plan for your videos.
            </p>
          </div>

          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {status === 'sent' ? (
            <div role="status" className="self-start rounded-card bg-white p-7 md:p-10">
              <h2 className="text-3xl md:text-4xl">We’ve got your brief</h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
                Thanks, {form.name}. We’ll reply to {form.email} within 24 hours.
              </p>
            </div>
          ) : status === 'email' ? (
            <div role="status" className="self-start rounded-card bg-white p-7 md:p-10">
              <h2 className="text-3xl md:text-4xl">One last step: press send</h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
                Your email app should now be open with your brief filled in. We only receive it once you send that email.
              </p>
              <p className="mt-6 font-semibold">Nothing opened? Copy your brief and email it to {CONTACT_EMAIL}</p>
              <pre className="mt-4 whitespace-pre-wrap break-words rounded-xl bg-cream p-4 font-sans text-sm leading-relaxed">{brief}</pre>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={copyBrief} className="btn btn-ink">
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                  {copied ? 'Copied' : 'Copy brief'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('editing');
                    setCopied(false);
                  }}
                  className="btn btn-line"
                >
                  Edit brief
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={label}>Your name</label>
                <input id="name" required autoComplete="name" value={form.name} onChange={set('name')} className="field" />
              </div>
              <div>
                <label htmlFor="email" className={label}>Work email</label>
                <input id="email" type="email" required autoComplete="email" value={form.email} onChange={set('email')} className="field" />
              </div>
              <div>
                <label htmlFor="brand" className={label}>Brand name</label>
                <input id="brand" required autoComplete="organization" value={form.brand} onChange={set('brand')} className="field" />
              </div>
              <div>
                <label htmlFor="website" className={label}>
                  Website or store <span className="font-normal text-muted">(optional)</span>
                </label>
                <input id="website" inputMode="url" autoComplete="url" value={form.website} onChange={set('website')} placeholder="yourbrand.com" className="field" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="package" className={label}>Package</label>
                <select id="package" value={form.package} onChange={set('package')} className="field">
                  {packages.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name}: {p.price} {p.unit}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="notes" className={label}>
                  What are you selling, and who buys it? <span className="font-normal text-muted">(optional)</span>
                </label>
                <textarea id="notes" rows={5} value={form.notes} onChange={set('notes')} className="field" />
              </div>
              <div className="sm:col-span-2">
                {/* Hidden from people; bots that fill it in are filtered out as spam. */}
                <input
                  type="text"
                  name="_gotcha"
                  value={trap}
                  onChange={e => setTrap(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn btn-ink w-full px-8 py-4 text-lg disabled:opacity-60 sm:w-auto"
                >
                  {!formEndpoint ? 'Continue in email' : status === 'sending' ? 'Sending…' : 'Send brief'}
                </button>
                {!formEndpoint && (
                  <p className="mt-3 text-sm text-muted">This opens your email app with everything filled in.</p>
                )}
                {status === 'failed' && (
                  <p role="alert" className="mt-4 font-semibold text-red-700">
                    Your brief wasn’t sent. Try again, or{' '}
                    <button type="button" onClick={openEmail} className="underline underline-offset-4">
                      send it by email
                    </button>
                    .
                  </p>
                )}
              </div>
            </form>
          )}
          </div>

          <aside className="space-y-6">
            <div>
              <h2 className="text-2xl">What happens next</h2>
              <ol className="mt-4 space-y-4 text-muted">
                <li><strong className="block text-ink">Within 24 hours</strong>We reply with matched creators and a plan.</li>
                <li><strong className="block text-ink">Days 2–4</strong>We write your hooks and scripts and shortlist creators.</li>
                <li><strong className="block text-ink">By day 14</strong>Your videos arrive, ready to launch.</li>
              </ol>
            </div>
            <div className="border-t border-cream-line pt-6">
              <h2 className="text-2xl">Prefer to write directly?</h2>
              <a href={`mailto:${CONTACT_EMAIL}`} className="mt-2 inline-block break-all font-semibold underline underline-offset-4">
                {CONTACT_EMAIL}
              </a>
              <WhatsAppLink className="mt-5 flex w-fit sm:hidden" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};
