import { useSelector, useDispatch } from "react-redux";
import { deleteRow } from "../features/table/tableSlice";
import { useMemo, useState } from "react";
import EditModal from "./EditModal";

import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender
} from "@tanstack/react-table";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function DataTable() {
  const data = useSelector(s => s.table);
  const dispatch = useDispatch();

  const [globalFilter,setGlobalFilter] = useState("");
  const [editRow,setEditRow] = useState(null);

  const columns = useMemo(()=>[
    {accessorKey:"id",header:"ID"},
    {accessorKey:"name",header:"Name"},
    {accessorKey:"email",header:"Email"},
    {accessorKey:"phone",header:"Phone"},
    {accessorKey:"city",header:"City"},

    {
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex gap-2">

          <button
            onClick={() => setEditRow(row.original)}
            className="px-2 py-1 bg-yellow-500 text-white rounded text-xs"
          >
            Edit
          </button>

          <button
            onClick={() => dispatch(deleteRow(row.original.id))}
            className="px-2 py-1 bg-red-600 text-white rounded text-xs"
          >
            Delete
          </button>

        </div>
      )
    }

  ],[]);

  const table = useReactTable({
    data,
    columns,
    state:{globalFilter},
    onGlobalFilterChange:setGlobalFilter,
    getCoreRowModel:getCoreRowModel(),
    getPaginationRowModel:getPaginationRowModel(),
    getSortedRowModel:getSortedRowModel(),
    getFilteredRowModel:getFilteredRowModel(),
    initialState:{ pagination:{ pageSize:10 } }
  });

  const downloadExcel = () => {
    const rows = table.getFilteredRowModel().rows.map(r=>r.original);
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb,ws,"Data");
    const buf = XLSX.write(wb,{type:"array",bookType:"xlsx"});
    saveAs(new Blob([buf]),"accounts.xlsx");
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">

      {/* toolbar */}
      <div className="flex justify-between mb-4 gap-3">
        <input
          className="input w-72"
          placeholder="Global search..."
          value={globalFilter}
          onChange={e=>setGlobalFilter(e.target.value)}
        />

        <button
          onClick={downloadExcel}
          className="bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Download Excel
        </button>
      </div>

      {/* table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-200">
            {table.getHeaderGroups().map(hg=>(
              <tr key={hg.id}>
                {hg.headers.map(h=>(
                  <th key={h.id}
                    onClick={h.column.getToggleSortingHandler()}
                    className="p-3 cursor-pointer">
                    {flexRender(h.column.columnDef.header,h.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map(r=>(
              <tr key={r.id} className="border-b hover:bg-indigo-50">
                {r.getVisibleCells().map(c=>(
                  <td key={c.id} className="p-3">
                    {flexRender(c.column.columnDef.cell,c.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* pagination */}
      <div className="flex justify-between mt-4">
        <button onClick={()=>table.previousPage()} className="border px-3 py-1 rounded">
          Prev
        </button>
        <button onClick={()=>table.nextPage()} className="border px-3 py-1 rounded">
          Next
        </button>
      </div>

      {/* edit modal */}
      <EditModal row={editRow} onClose={()=>setEditRow(null)} />
    </div>
  );
}
