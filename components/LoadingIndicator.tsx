interface LoadingIndicatorProps {
  label?: string;
}

const LoadingIndicator = ({ label = "Loading places..." }: LoadingIndicatorProps) => (
  <div
    role="status"
    aria-live="polite"
    className="flex flex-col items-center gap-3 py-16 text-zinc-500"
  >
    <span
      aria-hidden="true"
      className="size-8 animate-spin rounded-full border-4 border-zinc-200 border-t-rose-600"
    />
    <span>{label}</span>
  </div>
);

export default LoadingIndicator;
