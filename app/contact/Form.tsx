'use client';
import { useState } from 'react';
import { Mail } from 'lucide-react';
import { company, waLink } from '@/lib/config';
import { services } from '@/lib/data';
import { WhatsAppIcon } from '@/components/Chrome';

type F = { name: string; email: string; company: string; phone: string; service: string; budget: string; message: string };
const empty: F = { name: '', email: '', company: '', phone: '', service: '', budget: '', message: '' };
const labels: Record<keyof F, string> = { name: 'Name', email: 'Email', company: 'Company', phone: 'Phone', service: 'Service', budget: 'Budget', message: 'Project details' };
const budgets = ['Under ₹1 Lakh', '₹1 – 5 Lakh', '₹5 – 15 Lakh', 'Above ₹15 Lakh', 'Not sure yet'];

export default function Form() {
  const [v, setV] = useState<F>(empty);
  const [err, setErr] = useState<Partial<Record<keyof F, string>>>({});
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });

  function validate() {
    const x: Partial<Record<keyof F, string>> = {};
    if (!v.name.trim()) x.name = 'Please enter your name.';
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) x.email = 'Please enter a valid email address.';
    if (v.phone && v.phone.replace(/\D/g, '').length < 10) x.phone = 'Please enter a valid phone number.';
    if (!v.email.trim() && !v.phone.trim()) x.phone = 'Please give an email or phone number so we can reply.';
    if (v.message.trim().length < 10) x.message = 'Please describe your project in at least 10 characters.';
    setErr(x);
    return Object.keys(x).length === 0;
  }

  const summary = () => (Object.keys(v) as (keyof F)[]).filter(k => v[k].trim()).map(k => `${labels[k]}: ${v[k].trim()}`).join('\n');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNote(null);
    if (!validate()) return;
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value || 'whatsapp';

    if (company.formEndpoint && via === 'server') {
      setBusy(true);
      try {
        const r = await fetch(company.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) });
        if (r.ok) { setNote({ ok: true, text: 'Thank you! Your enquiry has been sent. We will get back to you within one business day.' }); setV(empty); }
        else setNote({ ok: false, text: 'Something went wrong. Please try WhatsApp or call us directly.' });
      } catch { setNote({ ok: false, text: 'Could not reach the server. Please try WhatsApp or call us directly.' }); }
      setBusy(false);
      return;
    }
    if (via === 'email') {
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent('Project enquiry from ' + v.name)}&body=${encodeURIComponent(summary())}`;
      setNote({ ok: true, text: 'Your email app has opened with your message ready. Just press send.' });
      return;
    }
    window.open(waLink(`Hi AaxiomCrest, I have a project enquiry.\n\n${summary()}`), '_blank', 'noopener,noreferrer');
    setNote({ ok: true, text: 'WhatsApp has opened with your message ready. Just press send and our team will reply shortly.' });
  }

  const input = 'mt-1 w-full border border-steel bg-white px-3 py-3 outline-none focus:border-emerald focus:ring-2 focus:ring-emerald/20 aria-[invalid=true]:border-red-600';
  const f = (k: keyof F, l: string, t = 'text', req = false, ac?: string) => (
    <label className="block">
      <span className="text-sm font-medium">{l}{req && <span className="text-red-600"> *</span>}</span>
      <input type={t} name={k} autoComplete={ac} value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `${k}-err` : undefined} className={input} />
      {err[k] && <span id={`${k}-err`} role="alert" className="text-sm text-red-700">{err[k]}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <div className="grid sm:grid-cols-2 gap-5">{f('name', 'Full name', 'text', true, 'name')}{f('company', 'Company', 'text', false, 'organization')}</div>
      <div className="grid sm:grid-cols-2 gap-5">{f('phone', 'Phone / WhatsApp', 'tel', true, 'tel')}{f('email', 'Email', 'email', false, 'email')}</div>
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="block"><span className="text-sm font-medium">Service required</span>
          <select name="service" value={v.service} onChange={set('service')} className={input}><option value="">Select a service</option>{services.map(s => <option key={s.slug}>{s.title}</option>)}<option>Other</option></select></label>
        <label className="block"><span className="text-sm font-medium">Estimated budget</span>
          <select name="budget" value={v.budget} onChange={set('budget')} className={input}><option value="">Select a range</option>{budgets.map(b => <option key={b}>{b}</option>)}</select></label>
      </div>
      <label className="block"><span className="text-sm font-medium">Project details<span className="text-red-600"> *</span></span>
        <textarea name="message" rows={5} value={v.message} onChange={set('message')} aria-invalid={!!err.message} aria-describedby={err.message ? 'message-err' : undefined} placeholder="Tell us about your idea, goals and timeline" className={input} />
        {err.message && <span id="message-err" role="alert" className="text-sm text-red-700">{err.message}</span>}</label>
      <div className="flex flex-wrap gap-3">
        {company.formEndpoint && <button type="submit" value="server" disabled={busy} className="btn bg-navy text-white hover:bg-emerald hover:text-navy disabled:opacity-60">{busy ? 'Sending…' : 'Send enquiry'}</button>}
        <button type="submit" value="whatsapp" className="btn bg-[#25D366] text-white hover:brightness-110"><WhatsAppIcon size={18} />Send via WhatsApp</button>
        <button type="submit" value="email" className="btn border border-navy text-navy hover:bg-navy hover:text-white"><Mail size={16} />Send via Email</button>
      </div>
      <p className="text-xs text-ink/60">By submitting, you agree to our <a href="/privacy/" className="underline">Privacy Policy</a>. We never share your details.</p>
      {note && <p role="status" className={`text-sm p-3 border ${note.ok ? 'border-emerald bg-emerald/10 text-ink' : 'border-red-600 bg-red-50 text-red-800'}`}>{note.text}</p>}
    </form>
  );
}
