
import { useEffect, useState } from "react";
import Papa from "papaparse";
import ResearchTable from "./ResearchTable";

function CsvResearchTable({ title, file }) {
  const [columns, setColumns] = useState([]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/cropsense/data/${file}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load research data.");
        }
        return response.text();
      })
      .then((csv) => {
        const result = Papa.parse(csv, {
          header: true,
          skipEmptyLines: true,
        });

        if (result.errors.length > 0) {
          throw new Error("There was an error reading this CSV.");
        }

        setColumns(result.meta.fields || []);
        setData(result.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [file]);

  if (loading) return <p>Loading {title}...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ResearchTable
      title={title}
      columns={columns}
      data={data}
    />
  );
}

export default CsvResearchTable;
