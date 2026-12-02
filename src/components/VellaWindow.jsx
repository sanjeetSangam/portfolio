import { useEffect, useRef, useState } from 'react';
import { useReducedMotion, useScrollTilt } from '../lib/motion';

const MEDIA = `${process.env.PUBLIC_URL}/media/vellamotion`;
const MODES = [
  { id: 'parallax', label: 'Parallax', tier: 'FREE' },
  { id: 'newspaper', label: 'Newspaper', tier: 'PRO' },
  { id: 'chart', label: 'Chart', tier: 'PRO' },
];

// A Premiere-style window that plays VellaMotion's real output clips.
export function VellaWindow() {
  const [mode, setMode] = useState('parallax');
  const winRef = useRef(null);
  const videoRef = useRef(null);
  const headRef = useRef(null);
  const reduced = useReducedMotion();
  useScrollTilt(winRef, -1);

  // Only start loading and playing the clip once the window is near the viewport.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reduced) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: '200px' }
    );
    io.observe(video);
    return () => io.disconnect();
  }, [mode, reduced]);

  // Move the timeline playhead with the clip.
  useEffect(() => {
    const video = videoRef.current;
    const head = headRef.current;
    if (!video || !head) return undefined;
    const onTime = () => {
      if (video.duration) head.style.left = `${35 + (video.currentTime / video.duration) * 24}%`;
    };
    video.addEventListener('timeupdate', onTime);
    return () => video.removeEventListener('timeupdate', onTime);
  }, [mode]);

  const current = MODES.find((m) => m.id === mode);
  return (
    <div className="persp">
      <div className="win" ref={winRef}>
        <div className="win-bar">
          <i />
          <i />
          <i />
          <span>Premiere Pro · Documentary edit · VellaMotion panel</span>
        </div>
        <div className="win-body">
          <div className="prog">
            <div className="modes" role="group" aria-label="VellaMotion output">
              {MODES.map((m) => (
                <button key={m.id} type="button" aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>
                  {m.label}
                  <small>{m.tier}</small>
                </button>
              ))}
            </div>
            <div className="screen">
              <video
                key={mode}
                ref={videoRef}
                src={`${MEDIA}/${mode}-16x9.mp4`}
                poster={`${MEDIA}/${mode}-16x9.jpg`}
                muted
                loop
                playsInline
                preload="none"
                aria-label={`VellaMotion output: ${current.label.toLowerCase()} shot`}
              />
              <span className="hud">Real output · {current.label}</span>
            </div>
          </div>
          <div className="panel">
            <img
              src={`${MEDIA}/panel-animate.png`}
              alt="VellaMotion's Animate panel inside Premiere Pro, with Animate clips and As one Sequence buttons"
              loading="lazy"
            />
          </div>
          <div className="tlx">
            <div className="trk">
              <div style={{ left: '3%', width: '30%', background: '#8aa2ff' }}>interview_a.mp4</div>
              <div style={{ left: '35%', width: '24%', background: '#f5b800' }}>vellamotion_{mode}</div>
              <div style={{ left: '61%', width: '35%', background: '#8aa2ff' }}>interview_b.mp4</div>
              <span className="ph" ref={headRef} style={{ left: '40%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
