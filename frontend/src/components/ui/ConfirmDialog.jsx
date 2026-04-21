'use client';

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  confirmTone = 'danger',
  busy = false,
  onCancel,
  onConfirm,
}) {
  if (!open) {
    return null;
  }

  const confirmClassName =
    confirmTone === 'danger'
      ? 'bg-rose-600 text-white hover:bg-rose-500'
      : 'bg-slate-950 text-white hover:bg-slate-800';

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 px-4">
      <div className="w-full max-w-md rounded-[1.75rem] bg-white p-6 shadow-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Confirm action</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">{title}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 disabled:opacity-60"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className={`rounded-full px-5 py-3 text-sm font-semibold transition disabled:opacity-60 ${confirmClassName}`}
          >
            {busy ? 'Working...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
