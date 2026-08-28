import type { ContentTable } from "@/content/types";

export function ContentTableView({ table }: { table: ContentTable }) {
  return (
    <div className="material-table-wrap">
      {table.caption ? <p className="material-table-caption">{table.caption}</p> : null}
      <table className="material-table">
        <thead>
          <tr>
            {table.headers.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={`${table.caption ?? "row"}-${i}-${row[0] ?? i}`}>
              {row.map((cell, j) => (
                <td key={`${i}-${j}-${cell.slice(0, 24)}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
