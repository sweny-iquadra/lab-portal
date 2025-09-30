import React, { useState } from "react";
import { useOrders } from "../context/OrdersContext";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
} from "@tanstack/react-table";
import { Upload, QrCode, Camera } from "lucide-react";
import StaticQrDisplay from "../components/QR/StaticQrDisplay";

const Reports: React.FC = () => {
  const { orders } = useOrders();

  // ✅ Local UI states
  const [showQrModal, setShowQrModal] = useState(false);
  const [showCamera, setShowCamera] = useState(false);

  // ✅ Table setup
  const columns = [
    {
      header: "Report ID",
      accessorKey: "id",
    },
    {
      header: "Patient Name",
      accessorKey: "patientName",
    },
    {
      header: "Test Type",
      accessorKey: "testType",
    },
    {
      header: "Status",
      accessorKey: "status",
    },
    {
      header: "Uploaded At",
      accessorKey: "createdDate",
    },
    {
      header: "Actions",
      cell: () => (
        <button className="text-blue-600 hover:underline flex items-center">
          <Upload className="h-4 w-4 mr-1" /> Upload Report
        </button>
      ),
    },
  ];

  const table = useReactTable({
    data: orders,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <div className="flex space-x-3">
          {/* ✅ Upload button */}
          <button
            onClick={() => {
              const input = document.createElement("input");
              input.type = "file";
              input.accept = "*/*"; // allow all files (or limit to ".pdf,.jpg,.png")
              input.onchange = (e: any) => {
                const file = e.target.files[0];
                if (file) {
                  console.log("File selected:", file.name);
                  // TODO: integrate upload logic (attach to report row if needed)
                }
              };
              input.click();
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center"
          >
            <Upload className="h-4 w-4 mr-2" /> Upload
          </button>

          {/* ✅ QR Code button */}
          <button
            onClick={() => setShowQrModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-md flex items-center"
          >
            <QrCode className="h-4 w-4 mr-2" /> Lab Portal QR
          </button>

          {/* ✅ Camera button */}
          <button
            onClick={() => setShowCamera((prev) => !prev)}
            className="bg-purple-600 text-white px-4 py-2 rounded-md flex items-center"
          >
            <Camera className="h-4 w-4 mr-2" /> Scan with Camera
          </button>
        </div>
      </div>

      {/* ✅ Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow border">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="bg-gray-100 text-left">
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="p-2 border-b cursor-pointer select-none"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {{
                      asc: " 🔼",
                      desc: " 🔽",
                    }[header.column.getIsSorted() as string] ?? null}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="text-sm text-gray-700">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="p-2 border-b">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* QR Modal */}
      {showQrModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-4 text-center">
              Scan to Access
            </h2>
            {/* ✅ Only QR code here */}
            <StaticQrDisplay onClose={() => setShowQrModal(false)} />

            {/* Close button */}
            <div className="mt-4 text-center">
              <button
                onClick={() => setShowQrModal(false)}
                className="mt-2 bg-gray-500 text-white px-4 py-2 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ✅ Camera Placeholder */}
      {showCamera && (
        <div className="bg-gray-100 p-6 rounded-lg text-center">
          <p className="text-gray-600 italic">
            📷 Camera preview feature will be added here…
          </p>
        </div>
      )}
    </div>
  );
};

export default Reports;