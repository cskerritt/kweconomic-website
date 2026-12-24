import type { TableData } from "@/data/types";

/** The bordered comparison table the case-type hubs, methods, and guides share: a visually hidden caption, scoped
 * column and row headers, and a sideways-scrolling region a keyboard can reach on a phone. */
export default function DataTable({ table }: { table: TableData }) {
  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a table that scrolls sideways on a phone must be reachable by keyboard (WCAG 2.1.1), as in Comparison.tsx
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={table.heading}>
      <table className="w-full min-w-[40rem] border border-neutral-200 text-neutral-700">
        <caption className="sr-only">{table.caption}</caption>
        <thead className="bg-neutral-50">
          <tr>
            {table.columns.map((col) => (
              <th key={col} scope="col" className="text-left align-top p-2 text-navy">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.label} className="border-t border-neutral-200">
              <th scope="row" className="text-left align-top p-2 font-medium text-navy">{row.label}</th>
              {row.cells.map((cell, i) => (
                <td key={table.columns[i + 1]} className="align-top p-2">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
