'use client';

import { strings } from 'lib/constants/strings.fr';
import { useCallback, useState } from 'react';
import { saveCartNote } from './actions';

export function CartNoteInput({ initialNote }: { initialNote?: string }) {
  const [isOpen, setIsOpen] = useState(!!initialNote);
  const [note, setNote] = useState(initialNote || '');

  const handleBlur = useCallback(async () => {
    await saveCartNote(note);
  }, [note]);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="mt-2 cursor-pointer text-sm text-dark-500 underline underline-offset-2 transition-colors hover:text-dark-900"
      >
        {strings.cartNoteAdd}
      </button>
    );
  }

  return (
    <div className="mt-2">
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        onBlur={handleBlur}
        placeholder={strings.cartNotePlaceholder}
        rows={2}
        className="w-full resize-none rounded border border-neutral-200 px-3 py-2 text-sm text-dark-900 placeholder:text-neutral-400 focus:border-yellow-electric focus:outline-none"
      />
    </div>
  );
}
