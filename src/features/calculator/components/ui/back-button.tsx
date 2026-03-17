export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-w-[8rem] items-center justify-center rounded-full border border-black bg-transparent px-6 py-3 text-[1rem] font-semibold text-black transition hover:bg-black/5"
    >
      Back
    </button>
  );
}
