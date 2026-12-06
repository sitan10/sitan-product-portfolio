
function ResearchTable({ title, columns, data }) {
  return (
    <section className="research-table-section">
      <div className="research-table-heading">
        <h2>{title}</h2>
        <span>{data.length} entries</span>
      </div>

      <div
        className="research-table-wrapper"
        role="region"
        aria-label={`${title} table`}
        tabIndex={0}
      >
        <table className="research-table">
          <thead>
            <tr>
              {columns.map((column, index) => (
                <th key={index} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map((column, colIndex) => (
                  <td key={colIndex}>
                    {row[column] || "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ResearchTable;
