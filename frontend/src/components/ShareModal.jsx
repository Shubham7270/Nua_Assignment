// import { useState } from "react";
// import api from "../api/axios";

// export default function ShareModal({ file, onClose }) {
//   const [emails, setEmails] = useState("");
//   const [link, setLink] = useState("");

//   const shareWithUsers = async () => {
//     const emailList = emails.split(",").map((e) => e.trim());

//     // Fetch users by email (simple approach)
//     const usersRes = await api.post("/users/by-emails", {
//       emails: emailList,
//     });

//     const userIds = usersRes.data.map((u) => u._id);

//     await api.post(`/share/file/${file._id}`, {
//       userIds,
//     });

//     alert("File shared with users");
//   };

//   const generateLink = async () => {
//     const res = await api.post(`/link/file/${file._id}`, {
//       expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
//     });
//     setLink(res.data.link);
//   };

//   return (
//     <div className="fixed inset-0 bg-white bg-opacity-30 flex items-center justify-center">
//       <div className="bg-white p-6 rounded w-96">
//         <h3 className="text-lg mb-4">Share {file.originalName}</h3>

//         {/* Share with users */}
//         <input
//           placeholder="Emails (comma separated)"
//           className="border p-2 w-full mb-3"
//           onChange={(e) => setEmails(e.target.value)}
//         />
//         <button
//           onClick={shareWithUsers}
//           className="bg-blue-600 text-white px-3 py-1 rounded mb-4"
//         >
//           Share with Users
//         </button>

//         {/* Share link */}
//         <button
//           onClick={generateLink}
//           className="bg-green-600 text-white px-3 py-1 rounded w-full"
//         >
//           Generate Share Link
//         </button>

//         {link && <p className="text-sm mt-3 break-all">{link}</p>}

//         <button onClick={onClose} className="text-red-500 mt-4 block mx-auto">
//           Close
//         </button>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import api from "../api/axios";

export default function ShareModal({ file, onClose }) {
  const [emails, setEmails] = useState("");
  const [link, setLink] = useState("");
  const [loading, setLoading] = useState(false);

  const shareWithUsers = async () => {
    if (!emails.trim()) return;

    try {
      setLoading(true);
      const emailList = emails.split(",").map((e) => e.trim());

      const usersRes = await api.post("/users/by-emails", {
        emails: emailList,
      });

      const userIds = usersRes.data.map((u) => u._id);

      await api.post(`/share/file/${file._id}`, { userIds });

      alert("File shared successfully");
      setEmails("");
    } finally {
      setLoading(false);
    }
  };

  const generateLink = async () => {
    const res = await api.post(`/link/file/${file._id}`, {
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });
    setLink(res.data.link);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Share File</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl"
          >
            ✕
          </button>
        </div>

        {/* File Info */}
        <div className="mb-5 p-3 bg-gray-100 rounded-lg">
          <p className="font-medium">📄 {file.originalName}</p>
          <p className="text-sm text-gray-500">
            {(file.size / 1024).toFixed(2)} KB
          </p>
        </div>

        {/* Share With Users */}
        <div className="mb-6">
          <label className="text-sm font-medium text-gray-600 block mb-1">
            Share with users
          </label>
          <input
            placeholder="Enter emails (comma separated)"
            value={emails}
            onChange={(e) => setEmails(e.target.value)}
            className="border rounded-lg p-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={shareWithUsers}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            Share
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-2 my-4">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="text-sm text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        {/* Share Link */}
        <button
          onClick={generateLink}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
        >
          Generate Share Link
        </button>

        {link && (
          <div className="mt-4 p-3 bg-gray-100 rounded-lg">
            <p className="text-sm font-medium mb-1">Shareable link</p>
            <p className="text-xs break-all text-blue-700">{link}</p>
          </div>
        )}
      </div>
    </div>
  );
}
