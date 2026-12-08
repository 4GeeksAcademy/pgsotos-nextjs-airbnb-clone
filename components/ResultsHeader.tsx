import SortControl from "@/components/SortControl";
import type { SortOrder } from "@/types/sort";

interface ResultsHeaderProps {
  count: number;
  sort: SortOrder;
  onSortChange: (order: SortOrder) => void;
}

const ResultsHeader = ({ count, sort, onSortChange }: ResultsHeaderProps) => (
  <div className="flex flex-wrap items-center justify-between gap-3 py-4">
    <p role="status" className="text-lg font-semibold">
      {count} {count === 1 ? "result" : "results"}
    </p>
    <SortControl value={sort} onChange={onSortChange} />
  </div>
);

export default ResultsHeader;
