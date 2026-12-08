import Link from "next/link";

interface BackLinkProps {
  href: string;
  label: string;
}

const BackLink = ({ href, label }: BackLinkProps) => (
  <Link
    href={href}
    className="inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
  >
    <span aria-hidden="true">←</span>
    {label}
  </Link>
);

export default BackLink;
