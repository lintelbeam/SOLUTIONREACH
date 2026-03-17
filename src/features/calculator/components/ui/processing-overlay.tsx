export function ProcessingOverlay({ isVisible }: { isVisible: boolean }) {
  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 px-6">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/65">Processing</p>
        <p className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-black">
          Generating your savings breakdown...
        </p>
      </div>
    </div>
  );
}
