import React from "react";
import QRCode from "react-qr-code";

interface StaticQrDisplayProps {
  onClose: () => void;
}

const StaticQrDisplay: React.FC<StaticQrDisplayProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-[340px] text-center relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
        >
          ✖
        </button>

        {/* Title */}
        <h2 className="text-xl font-semibold mb-2">Scan to Access</h2>
        <p className="text-gray-500 text-sm mb-4">
          Scan this QR code at the lab front desk to begin patient verification
        </p>

        {/* ✅ Only QR code */}
        <div className="flex justify-center mb-4">
          <QRCode value="https://lab-portal-demo.com/qr-access" size={180} />
        </div>
      </div>
    </div>
  );
};

export default StaticQrDisplay;