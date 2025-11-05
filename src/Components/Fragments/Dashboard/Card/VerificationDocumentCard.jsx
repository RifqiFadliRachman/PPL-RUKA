import React from "react";
import { FileText, Building } from "lucide-react";
import Button from "../../../Elements/Buttons/Button";

const VerificationDocumentCard = ({ documents = [], onView }) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
      <h3 className="text-base font-bold text-gray-900 mb-1">
        Dokumen Verifikasi
      </h3>
      <p className="text-xs text-gray-600 mb-3">
        Dokumen yang diunggah untuk proses verifikasi
      </p>

      <div className="space-y-2">
        {documents.length > 0 ? (
          documents.map((doc) => (
            <DocumentItem
              key={doc.id}
              name={doc.name}
              type={doc.type}
              url={doc.url}
              text={doc.text}
              onView={onView}
            />
          ))
        ) : (
          <p className="text-xs text-gray-500 italic">
            Belum ada dokumen yang diunggah
          </p>
        )}
      </div>
    </div>
  );
};

const DocumentItem = ({ name, type, url, text, onView }) => {
  // Tentukan ikon berdasarkan tipe dokumen
  const icon =
    type === "business_license" ? (
      <Building size={16} className="text-gray-600" />
    ) : (
      <FileText size={16} className="text-gray-600" />
    );

  return (
    <div className="flex items-center justify-between bg-blue-50 rounded-lg p-3">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-sm font-medium text-gray-900">{name}</span>
      </div>

      {url ? (
        <Button
          variant="outline"
          onClick={() => onView(type)}
          className="!border-gray-300 !text-gray-700 hover:!bg-gray-100 !py-1 !px-3 !text-xs"
        >
          Lihat
        </Button>
      ) : text ? (
        <span className="text-lg font-medium text-gray-800 break-words max-w-[180px] text-right">
          {text}
        </span>
      ) : (
        <span className="text-xs text-gray-500 italic">Tidak ada data</span>
      )}
    </div>
  );
};

export default VerificationDocumentCard;
