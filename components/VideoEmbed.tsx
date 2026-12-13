"use client";

import { useState } from "react";

export type VideoItem = {
  key: string;
  platform: string;
  title: string;
  embedUrl: string;
  pageUrl: string;
  vertical?: boolean;
};

type Props = {
  video: VideoItem;
  description: string;
  playLabel: string;
  openLabel: string;
};

export default function VideoEmbed({ video, description, playLabel, openLabel }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <article className="video-card">
      <div className={video.vertical ? "video-frame video-frame-vertical" : "video-frame"}>
        {loaded ? (
          <iframe
            src={video.embedUrl}
            title={`${video.platform}: ${video.title}`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="video-facade"
            onClick={() => setLoaded(true)}
            aria-label={`${playLabel}: ${video.platform} — ${video.title}`}
          >
            <span className="video-platform">{video.platform}</span>
            <span className="video-play" aria-hidden="true">
              ▶
            </span>
            <span className="video-facade-title">{video.title}</span>
          </button>
        )}
      </div>
      <div className="video-info">
        <p className="video-platform-label">{video.platform}</p>
        <h3>{video.title}</h3>
        <p>{description}</p>
        <a className="text-link" href={video.pageUrl} target="_blank" rel="noreferrer">
          {openLabel} {video.platform} →
        </a>
      </div>
    </article>
  );
}
