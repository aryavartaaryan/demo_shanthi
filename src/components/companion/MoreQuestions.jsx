/**
 * MoreQuestions — compact, collapsible access to a wide set of conversation
 * entry points. Collapsed it costs one small pill; expanded it reveals a
 * grouped chip cloud: what's on your mind · Shanthi's work · where you're
 * joining from. Keeps the welcome tidy while offering many ways in.
 */
import { useState } from 'react';
import { MORE_GROUPS } from '../../lib/companion';

export default function MoreQuestions({ onPick }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="comp-more" data-open={open ? 'true' : 'false'}>
      <button
        type="button"
        className="comp-more__toggle"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? 'Show fewer questions' : 'More questions'}
        <svg
          className="comp-more__chev"
          width="10"
          height="10"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="comp-more__panel">
          {MORE_GROUPS.map((g) => (
            <div key={g.label} className="comp-more__group">
              <span className="comp-more__label">{g.label}</span>
              <div className="comp-more__chips">
                {g.items.map((label) => (
                  <button
                    key={label}
                    type="button"
                    className="comp-more__chip"
                    onClick={() => {
                      onPick(label);
                      setOpen(false);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
