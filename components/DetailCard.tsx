import React, { useLayoutEffect, useRef, useId } from 'react';
import { X } from 'lucide-react';

interface DetailCardProps {
  title: string;
  label: string;
  children: React.ReactNode;
  onClose: () => void;
}

export const DetailCard: React.FC<DetailCardProps> = ({ title, label, children, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  useLayoutEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    if (dialogRef.current) {
      dialogRef.current.scrollTop = 0;
    }
  }, [title]);

  return (
    <dialog ref={dialogRef} className="panel detail-card" aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        const dialog = event.currentTarget;
        if (event.target !== dialog) return;
        const { left, right, top, bottom } = dialog.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
          dialog.close();
        }
      }}>
      <header className="detail-header">
        <div>
          <p className="eyebrow">{label}</p>
          <h2 id={titleId}>{title}</h2>
        </div>
        <button ref={closeRef} type="button" className="icon-button" aria-label="Close details"
          onClick={() => dialogRef.current?.close()}>
          <X size={19} aria-hidden="true" />
        </button>
      </header>
      <div className="detail-content">{children}</div>
    </dialog>
  );
};
