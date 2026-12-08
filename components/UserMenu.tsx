const UserMenu = () => (
  <div className="flex shrink-0 items-center gap-1">
    <button
      type="button"
      aria-label="Language and region"
      className="hidden size-10 items-center justify-center rounded-full hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-rose-600 md:flex"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </svg>
    </button>
    <button
      type="button"
      aria-label="User menu"
      className="flex h-10 items-center gap-2 rounded-full border border-zinc-300 px-3 hover:shadow-md focus-visible:outline-2 focus-visible:outline-rose-600"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2">
        <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-zinc-500">
        <circle cx="12" cy="9" r="4" />
        <path d="M4 21c0-4 4-6 8-6s8 2 8 6z" />
      </svg>
    </button>
  </div>
);

export default UserMenu;
