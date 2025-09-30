import React, { useState } from "react";

const PatientVerification: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-6 bg-white rounded-xl shadow-md max-w-lg mx-auto mt-10">
        <h2 className="text-xl font-bold mb-4">Verification Complete ✅</h2>
        <p>Booking ID: <span className="font-mono">ORD-12345</span></p>
        <p>Status: <span className="text-green-600">Assigned</span></p>
        <p>Assigned To: <span className="font-semibold">John Doe (Phlebotomist)</span></p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-xl shadow-md max-w-lg mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4">Patient Verification</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Patient ID" className="border p-2 w-full rounded" />
        <input type="text" placeholder="Patient Name" className="border p-2 w-full rounded" />
        <input type="text" placeholder="Phone Number" className="border p-2 w-full rounded" />
        <select className="border p-2 w-full rounded">
          <option>Choose Test</option>
          <option>Blood Test</option>
          <option>MRI</option>
          <option>X-Ray</option>
        </select>
        <select className="border p-2 w-full rounded">
          <option>Collection Method</option>
          <option>Home Collection</option>
          <option>Walk-In</option>
        </select>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Verify Patient
        </button>
      </form>
    </div>
  );
};

export default PatientVerification;