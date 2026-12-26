import { useEffect, useState } from 'react';
import { BOOKING_OPTIONS, SITE_CONFIG } from '../config/siteConfig';

export default function BookingDrawer({ isOpen, initialService, onClose }) {
  const [service, setService] = useState(BOOKING_OPTIONS[1]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [previewMsg, setPreviewMsg] = useState('');
  const [copyLabel, setCopyLabel] = useState('Copy Message');

  useEffect(() => {
    if (isOpen) {
      setPreviewMsg('');
      setCopyLabel('Copy Message');
      if (initialService) {
        const matched =
          BOOKING_OPTIONS.find((opt) => opt === initialService) ||
          BOOKING_OPTIONS.find((opt) => opt.includes(initialService)) ||
          BOOKING_OPTIONS[1];
        setService(matched);
      }
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedNotes = notes.trim();
    const msg = `Hi ${SITE_CONFIG.brandName}!\n\nName: ${trimmedName}\nPhone: ${trimmedPhone}\nService / Product: ${service}${
      trimmedNotes ? `\nNotes: ${trimmedNotes}` : ''
    }`;
    setPreviewMsg(msg);
    setCopyLabel('Copy Message');
  };

  const handleCopy = async () => {
    if (!previewMsg) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(previewMsg);
      } else {
        const ta = document.createElement('textarea');
        ta.value = previewMsg;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopyLabel('Copied!');
      setTimeout(() => setCopyLabel('Copy Message'), 1800);
    } catch {
      setCopyLabel('Select & Copy');
    }
  };

  return (
    <div
      id="bookingDrawer"
      className={`fixed inset-0 z-50 ${isOpen ? 'is-open' : ''}`}
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawerHeading"
    >
      <div
        id="drawerBackdrop"
        onClick={onClose}
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
      />
      <div
        id="drawerPanel"
        className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-ivory shadow-2xl border-l border-teal/15 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto"
      >
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-coral">
                Book / Order
              </span>
              <h3 id="drawerHeading" className="font-serif text-3xl font-bold text-teal">
                Connect with us
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="h-9 w-9 rounded-full bg-teal/10 text-teal font-bold flex items-center justify-center hover:bg-teal hover:text-ivory transition-colors"
              aria-label="Close booking drawer"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="drawerService"
                className="block text-xs font-bold uppercase tracking-wider text-ink/70 mb-1.5"
              >
                Select Service / Product
              </label>
              <select
                id="drawerService"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-teal/20 bg-white px-4 py-3 text-sm font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-teal"
              >
                {BOOKING_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="drawerName"
                className="block text-xs font-bold uppercase tracking-wider text-ink/70 mb-1.5"
              >
                Full Name
              </label>
              <input
                id="drawerName"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ramesh Hegde"
                className="w-full rounded-xl border border-teal/20 bg-white px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-teal"
              />
            </div>

            <div>
              <label
                htmlFor="drawerPhone"
                className="block text-xs font-bold uppercase tracking-wider text-ink/70 mb-1.5"
              >
                Phone / WhatsApp Number
              </label>
              <input
                id="drawerPhone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g., +91 96635 41622"
                className="w-full rounded-xl border border-teal/20 bg-white px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-teal"
              />
            </div>

            <div>
              <label
                htmlFor="drawerNotes"
                className="block text-xs font-bold uppercase tracking-wider text-ink/70 mb-1.5"
              >
                Farm Location / Notes (Optional)
              </label>
              <textarea
                id="drawerNotes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Taluk, crop type, acreage, or pack quantity..."
                className="w-full rounded-xl border border-teal/20 bg-white px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-teal resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-coral py-3.5 text-sm font-bold text-white shadow-lg shadow-coral/30 hover:bg-coral-hover transition-all"
            >
              Generate WhatsApp Inquiry
            </button>
          </form>

          {previewMsg && (
            <div className="mt-6 rounded-2xl border border-teal/20 bg-white p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-teal uppercase tracking-wider">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Inquiry Ready
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="rounded-full bg-ivory border border-teal/20 px-3 py-1 text-[11px] font-bold text-teal hover:bg-teal hover:text-ivory transition-colors"
                >
                  {copyLabel}
                </button>
              </div>
              <p className="text-xs text-ink/80 whitespace-pre-line leading-relaxed font-medium bg-ivory p-3 rounded-xl">
                {previewMsg}
              </p>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  previewMsg
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center rounded-full bg-teal py-2.5 text-xs font-bold text-ivory hover:bg-teal-dark transition-colors"
              >
                Open in WhatsApp →
              </a>
            </div>
          )}
        </div>

        <p className="mt-6 text-[11px] text-ink/50 text-center">
          {SITE_CONFIG.brandName} • {SITE_CONFIG.regionShort}
        </p>
      </div>
    </div>
  );
}
