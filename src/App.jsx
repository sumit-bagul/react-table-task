import TableForm from "./components/TableForm";
import DataTable from "./components/DataTable";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 shadow">
        <h1 className="text-2xl font-bold">Account Dashboard</h1>
        <p className="text-sm opacity-90">
          React Table with Filter • Sorting • Pagination • Excel Export
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        <TableForm />
        <DataTable />
      </div>

    </div>
  );
}

