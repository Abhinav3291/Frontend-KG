import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BadgeCheck, Search } from 'lucide-react';
import { contact } from '../lib/content';

export default function VerifyLookupPage() {
  const [certId, setCertId] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    document.title = `Verify Certificate | ${contact.companyName}`;
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = certId.trim();
    if (!trimmed) {
      setError('Please enter a certificate ID.');
      return;
    }
    navigate(`/verify/${encodeURIComponent(trimmed)}`);
  };

  return (
    <div className="bg-white">
      <section className="dots border-b border-slate-100 px-4 py-6 text-center sm:px-6 md:py-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-ink md:text-[36px]">
            Verify <span className="text-brand">Certificate</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600 md:text-base">
            Enter a KG certificate ID to view its official verification status.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-xl px-4 py-12 sm:px-6 md:py-[72px] lg:px-8">
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-soft text-brand">
              <BadgeCheck className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-ink">Certificate ID Lookup</h2>
              <p className="text-xs text-slate-500">Courses and internships issued by KG</p>
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="cert-id" className="block text-sm font-bold text-ink">
              Certificate ID
            </label>
            <input
              id="cert-id"
              type="text"
              value={certId}
              onChange={(e) => {
                setCertId(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. KG-2026-001"
              className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 text-base focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
            {error && <p className="mt-2 text-xs font-medium text-rose-600">{error}</p>}
          </div>

          <button
            type="submit"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <Search className="h-4 w-4" />
            Verify certificate
          </button>
        </form>
      </section>
    </div>
  );
}
