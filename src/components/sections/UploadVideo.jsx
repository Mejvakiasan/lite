import { useState } from "react";

function UploadVideo() {
  const [videoUrl, setVideoUrl] = useState("");

  const handleUpload = async (event) => {
    const file = event.target.files[0];
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "portfolio_upload"); // your preset

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/video/upload",
      { method: "POST", body: formData }
    );

    const data = await res.json();
    setVideoUrl(data.secure_url); // Cloudinary video URL
  };

  return (
    <div>
      <input type="file" onChange={handleUpload} />
      {videoUrl && (
        <video controls width="640">
          <source src={videoUrl} type="video/mp4" />
        </video>
      )}
    </div>
  );
}

export default UploadVideo;
