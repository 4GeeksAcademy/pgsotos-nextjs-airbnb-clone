import Link from "next/link";
import SearchField from "@/components/SearchField";
import UserMenu from "@/components/UserMenu";

interface NavbarProps {
  query: string;
  onQueryChange: (query: string) => void;
}

const Navbar = ({ query, onQueryChange }: NavbarProps) => (
  <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white text-zinc-900">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 md:flex-nowrap md:px-6">
      <Link
        href="/"
        className="order-1 text-xl font-bold text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-600"
      >
        stayfinder
      </Link>
      <div className="order-3 w-full md:order-2 md:mx-auto md:max-w-md md:flex-1">
        <SearchField query={query} onQueryChange={onQueryChange} />
      </div>
      <div className="order-2 ml-auto flex items-center gap-2 md:order-3 md:ml-0">
        <Link
          href="/catalog"
          className="inline-flex h-10 items-center rounded-full px-3 text-sm font-medium hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
        >
          Catalog
        </Link>
        <UserMenu />
      </div>
    </div>
  </header>
);

export default Navbar;
