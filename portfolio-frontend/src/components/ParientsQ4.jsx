import React, { useEffect, useState } from "react";

export default function PatientsQ4() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const BASE_URL = "https://api.example.com/v1";
  const API_KEY = "YOUR_API_KEY";

  useEffect(() => {
    const fetchPatients = async () => {
      const res = await fetch(${BASE_URL}/patients, {
        headers: { Authorization: Bearer ${API_KEY} },
      });
      const data = await res.json();
      setPatients(data);
    };
    fetchPatients();
  }, []);

  const fetchDetails = async (id) => {
    const res = await fetch(${BASE_URL}/patients/${id}, {
      headers: { Authorization: Bearer ${API_KEY} },
    });
    const data = await res.json();
    setSelected(data);
  };

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toString().includes(search)
  );

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Patients</h1>

      <input
        className="border p-2 mb-4 w-full"
        placeholder="Search by name or ID..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="border w-full">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">ID</th>
            <th className="p-2">Name</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((p) => (
            <tr
              key={p.id}
              className="border-b cursor-pointer hover:bg-gray-50"
              onClick={() => fetchDetails(p.id)}
            >
              <td className="p-2">{p.id}</td>
              <td className="p-2">{p.name}</td>
              <td className="p-2">{p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div className="mt-6 p-4 border rounded shadow bg-white">
          <h2 className="text-lg font-bold mb-2">{selected.name}</h2>
          <p><b>ID:</b> {selected.id}</p>
          <p><b>Status:</b> {selected.status}</p>
          <p><b>Age:</b> {selected.age}</p>
          <p><b>Address:</b> {selected.address}</p>
        </div>
      )}
    </div>
  );
}