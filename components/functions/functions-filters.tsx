import { FilterPill } from "@/components/functions/filter-pill";
import { Panel } from "@/components/ui/panel";
import type { Work } from "@/types/content";

type FunctionsFiltersProps = {
  works: Array<Pick<Work, "id" | "title">>;
  selectedWorkId: Work["id"] | "all";
  onSelectWork: (workId: Work["id"] | "all") => void;
  onClear: () => void;
};

export function FunctionsFilters({
  works,
  selectedWorkId,
  onSelectWork,
  onClear,
}: FunctionsFiltersProps) {
  const hasActiveFilter = selectedWorkId !== "all";

  return (
    <Panel variant="strong" padding="sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="section-eyebrow">
            Filtro por obra
          </p>
          <p className="mt-2 text-sm leading-7 text-muted">
            La agenda ya usa contenido real y deja margen para sumar mas filtros
            sin rehacer la UI.
          </p>
        </div>

        <button
          type="button"
          onClick={onClear}
          disabled={!hasActiveFilter}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-line px-4 text-sm font-medium text-foreground disabled:cursor-not-allowed disabled:opacity-40 hover:bg-foreground/5"
        >
          Limpiar filtros
        </button>
      </div>

      <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
        <FilterPill
          label="Todas"
          active={selectedWorkId === "all"}
          onClick={() => onSelectWork("all")}
        />
        {works.map((work) => (
          <FilterPill
            key={work.id}
            label={work.title}
            active={selectedWorkId === work.id}
            onClick={() => onSelectWork(work.id)}
          />
        ))}
      </div>
    </Panel>
  );
}
