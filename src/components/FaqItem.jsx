import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function FaqItem({ q, a, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`faq-item ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className="faq-question"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{q}</span>
        <span className="faq-plus-icon" aria-hidden="true">
          <Plus size={19} strokeWidth={2} />
        </span>
      </button>
      <div className="faq-body">
        <div className="faq-body-inner">
          <p className="faq-answer">{a}</p>
        </div>
      </div>
    </div>
  );
}
