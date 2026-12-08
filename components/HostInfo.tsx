import type { Host } from "@/types/room";

interface HostInfoProps {
  host: Host;
}

const HostInfo = ({ host }: HostInfoProps) => (
  <section aria-label="Host" className="flex items-center gap-4 border-y border-zinc-200 py-6">
    <div
      aria-hidden="true"
      className="grid size-12 place-items-center rounded-full bg-zinc-200 font-semibold text-zinc-600"
    >
      {host.name.charAt(0)}
    </div>
    <div>
      <h2 className="font-semibold">Hosted by {host.name}</h2>
      <p className="text-sm text-zinc-500">{host.yearsHosting} years hosting</p>
    </div>
  </section>
);

export default HostInfo;
