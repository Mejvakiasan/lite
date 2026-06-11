import { useEffect, useState } from "react";

function VideoGallery() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    fetch("/videos.json") // or Firestore fetch
      .then(res => res.json())
      .then(data => setVideos(data));
  }, []);

  return (
    <div>
      {videos.map((url, idx) => (
        <video key={idx} controls width="640">
          <source src={url} type="video/mp4" />
        </video>
      ))}
    </div>
  );
}

export default VideoGallery;
