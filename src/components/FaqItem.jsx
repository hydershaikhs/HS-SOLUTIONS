import { useState, useRef } from 'react';
import { Plus } from 'lucide-react';

export default function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef(null);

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
      <div
        ref={bodyRef}
        className="faq-body"
        style={{
          maxHeight: open ? `${bodyRef.current ? bodyRef.current.scrollHeight : 320}px` : '0px',
        }}
      >
        <p className="faq-answer">{a}</p>
      </div>
    </div>
  );
}
