interface GuestCounterProps {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

const buttonClass =
  "grid size-11 place-items-center rounded-full border border-zinc-300 text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:cursor-not-allowed disabled:opacity-40";

const GuestCounter = ({ value, min, max, onChange }: GuestCounterProps) => (
  <div className="flex items-center gap-3">
    <button
      type="button"
      aria-label="Decrease guests"
      disabled={value <= min}
      onClick={() => onChange(value - 1)}
      className={buttonClass}
    >
      <span aria-hidden="true">−</span>
    </button>
    <span aria-live="polite" className="min-w-16 text-center">
      {value} {value === 1 ? "guest" : "guests"}
    </span>
    <button
      type="button"
      aria-label="Increase guests"
      disabled={value >= max}
      onClick={() => onChange(value + 1)}
      className={buttonClass}
    >
      <span aria-hidden="true">+</span>
    </button>
  </div>
);

export default GuestCounter;
