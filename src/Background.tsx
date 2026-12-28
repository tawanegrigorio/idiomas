import { useState } from "react";
import "./Background.css";

function Background() {
  const [videoAtual, setVideoAtual] = useState(0);

  const videosDesktop = [
    "/video/desktop1.mp4",
    "/video/desktop2.mp4",
  ];

  const videosMobile = [
    "/video/mobile1.mp4",
    "/video/mobile2.mp4",
  ];

  function proximoVideo() {
    setVideoAtual((atual) => (atual + 1) % 2);
  }

  return (
    <div className="background-hero">
      <video
        className="video-desktop"
        src={videosDesktop[videoAtual]}
        autoPlay
        muted
        playsInline
        onEnded={proximoVideo}
      />

      <video
        className="video-mobile"
        src={videosMobile[videoAtual]}
        autoPlay
        muted
        playsInline
        onEnded={proximoVideo}
      />
    </div>
  );
}

export default Background;