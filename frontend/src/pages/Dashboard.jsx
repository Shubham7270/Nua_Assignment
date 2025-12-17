import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ShareModal from "../components/ShareModal";
import api from "../api/axios";

export default function Dashboard() {
  const [files, setFiles] = useState([]);
  const [sharedFiles, setSharedFiles] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const fetchFiles = async () => {
    const myRes = await api.get("/files/my");
    const sharedRes = await api.get("/files/shared-with-me");

    setFiles(myRes.data.files);
    setSharedFiles(sharedRes.data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchFiles();
  }, []);

  const handleFileChange = (e) => {
    setSelectedFiles(e.target.files);
  };

  const handleUpload = async () => {
    if (!selectedFiles.length) return;

    setUploading(true);

    const formData = new FormData();
    Array.from(selectedFiles).forEach((file) => formData.append("files", file));

    await api.post("/files/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    setSelectedFiles([]);
    await fetchFiles();
    setUploading(false);
  };

  const downloadFile = async (fileId, fileName) => {
    const res = await api.get(`/files/download/${fileId}`, {
      responseType: "blob",
    });

    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const FileCard = ({ file, showShare }) => (
    <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition">
      <div className="flex items-center gap-4">
        <div className="text-2xl">📄</div>
        <div>
          <p className="font-medium">{file.originalname}</p>
          <p className="text-sm text-gray-500">
            {(file.size / 1024).toFixed(2)} KB
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        {showShare && (
          <button
            onClick={() => setSelectedFile(file)}
            className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Share
          </button>
        )}
        <button
          onClick={() => downloadFile(file._id, file.originalname)}
          className="px-3 py-1 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Download
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">📁 File Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Upload Section */}
        <div className="bg-white p-6 rounded-2xl shadow mb-10">
          <h2 className="text-lg font-semibold mb-4">Upload Files</h2>

          <input
            type="file"
            multiple
            onChange={handleFileChange}
            className="mb-4"
          />

          {selectedFiles.length > 0 && (
            <ul className="text-sm text-gray-600 mb-4 list-disc ml-5">
              {Array.from(selectedFiles).map((file, idx) => (
                <li key={idx}>{file.name}</li>
              ))}
            </ul>
          )}

          <button
            onClick={handleUpload}
            disabled={!selectedFiles.length || uploading}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg disabled:opacity-50 hover:bg-blue-700"
          >
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </div>

        {/* My Files */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-4">My Files</h2>

          {files.length === 0 ? (
            <p className="text-gray-500">You haven’t uploaded any files yet.</p>
          ) : (
            <div className="grid gap-4">
              {files.map((file) => (
                <FileCard key={file._id} file={file} showShare />
              ))}
            </div>
          )}
        </section>

        {/* Shared With Me */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Shared With Me</h2>

          {sharedFiles.length === 0 ? (
            <p className="text-gray-500">No files shared with you.</p>
          ) : (
            <div className="grid gap-4">
              {sharedFiles.map((file) => (
                <FileCard key={file._id} file={file} />
              ))}
            </div>
          )}
        </section>
      </main>

      {selectedFile && (
        <ShareModal file={selectedFile} onClose={() => setSelectedFile(null)} />
      )}
    </div>
  );
}
