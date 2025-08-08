// nextjs/components/UploadWidget.tsx

"use client";

import { useState } from "react";

export default function UploadWidget() {
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (res.ok) {
      setImageUrl(data.secure_url);
    } else {
      console.error("Upload failed:", data.error);
    }
  };

  return (
    <div className="upload-widget">
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />
      <button onClick={handleUpload} disabled={!file}>
        Upload Image
      </button>

      {imageUrl && (
        <div className="uploaded-preview">
          <p>Uploaded image:</p>
          <img src={imageUrl} alt="Uploaded" width={300} />
        </div>
      )}
    </div>
  );
}
