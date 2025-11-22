import { useState, useRef } from "react";

// Import your videos
import video1 from "../assets/7_Hyperkinetic_Movement_Disorders_Dystoniadfd1cf5f_9E36_4Dc4_9E4d.mp4";
import video2 from "../assets/7_Hyperkinetic_Movement_Disorders_Myoclonus59c01472_45A5_4761_88E8.mp4";
import video3 from "../assets/7_Hyperkinetic_Movement_Disorders_Ticsf5d8aa1b_2Cd1_47C1_Afb2_Df5f7f16c179.mp4";

function VideoGrid() {
  const [search, setSearch] = useState("");
  const videoRefs = useRef([]);

  const videos = [
    { title: "Heart Surgery Procedure", src: video1 },
    { title: "MRI Scan Tutorial", src: video2 },
    { title: "Medical Emergency Response", src: video3 },
  ];

  const filteredVideos = videos.filter((v) =>
    v.title.toLowerCase().includes(search.toLowerCase())
  );

  const handlePlay = (index) => {
    videoRefs.current.forEach((video, i) => {
      if (i !== index && video) {
        video.pause();
      }
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Medical Video Library</h1>

      <input
        type="text"
        placeholder="Search videos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "10%",
          padding: "10px",
          margin: "20px 0",
          fontSize: "18px",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredVideos.map((v, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <h3>{v.title}</h3>

            <video
              width="100%"
              controls
              ref={(el) => (videoRefs.current[i] = el)}
              onPlay={() => handlePlay(i)}
            >
              <source src={v.src} type="video/mp4" />
            </video>
          </div>
        ))}
      </div>
    </div>
  );
}

export default VideoGrid;
