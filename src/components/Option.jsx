import React from "react";

export default function Option({ label, selected, state='neutral', onClick }){
  const cls = [
    'option',
    selected ? 'selected' : '',
    state === 'correct' ? 'correct' : '',
    state === 'incorrect' ? 'incorrect' : ''
  ].join(' ');

  return (
    <button
      className={cls}
      onClick={onClick}
      role="radio"
      aria-checked={!!selected}
    >
      {label}
    </button>
  );
}
