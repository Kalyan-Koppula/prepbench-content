import { useState } from "react";

const EMPLOYEES = [
  { id: 1, name: "Asha Rao", department: "Engineering", salary: 125000 },
  { id: 2, name: "Ben Ortiz", department: "Design", salary: 98000 },
  { id: 3, name: "Chen Wei", department: "Engineering", salary: 142000 },
  { id: 4, name: "Divya Nair", department: "Marketing", salary: 87000 },
  { id: 5, name: "Elif Kaya", department: "Sales", salary: 76000 },
  { id: 6, name: "Farah Haddad", department: "Engineering", salary: 118000 },
  { id: 7, name: "Goran Petrov", department: "Design", salary: 105000 },
  { id: 8, name: "Hana Sato", department: "Sales", salary: 69000 },
  { id: 9, name: "Ivan Silva", department: "Marketing", salary: 93000 },
  { id: 10, name: "Jade Kim", department: "Engineering", salary: 131000 },
  { id: 11, name: "Kofi Mensah", department: "Sales", salary: 81000 },
  { id: 12, name: "Lena Fischer", department: "Design", salary: 112000 },
];
const PAGE_SIZE = 5;

export default function App() {
  const [page, setPage] = useState(1);

  // TODO: filter, sort (asc → desc → none), paginate, aria-sort, empty state

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 560, margin: "24px auto" }}>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Salary</th>
          </tr>
        </thead>
        <tbody>
          {EMPLOYEES.map((e) => (
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.department}</td>
              <td>{e.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
