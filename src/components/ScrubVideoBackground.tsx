import {useEffect, useRef, useState} from 'react';
import heroPoster from '../assets/images/hero_felt_1_left_1797177227208.jpg';

const SENSITIVITY = 0.8;

export function ScrubVideoBackground() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);
  const pendingSeekRef = useRef<boolean>(false);
  const seekTimeoutRef = useRef<number | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const clearSeekTimeout = () => {
      if (seekTimeoutRef.current !== null) {
        window.clearTimeout(seekTimeoutRef.current);
        seekTimeoutRef.current = null;
      }
    };

    const performSeek = (video: HTMLVideoElement, time: number) => {
      try {
        isSeekingRef.current = true;
        clearSeekTimeout();
        seekTimeoutRef.current = window.setTimeout(() => {
          isSeekingRef.current = false;
          pendingSeekRef.current = false;
        }, 150);
        video.currentTime = time;
      } catch {
        isSeekingRef.current = false;
        pendingSeekRef.current = false;
        clearSeekTimeout();
      }
    };

    const scrubByDelta = (deltaX: number) => {
      const video = videoRef.current;
      if (
        !video ||
        videoFailed ||
        video.readyState < 1 ||
        !Number.isFinite(video.duration) ||
        video.duration <= 0
      ) {
        return;
      }

      const maxTime = Math.max(0, video.duration - 0.02);
      const viewportWidth = Math.max(window.innerWidth, 1);
      const timeOffset = (deltaX / viewportWidth) * SENSITIVITY * video.duration;
      const nextTime = Math.max(
        0,
        Math.min(maxTime, targetTimeRef.current + timeOffset),
      );

      targetTimeRef.current = nextTime;

      if (!isSeekingRef.current) {
        performSeek(video, nextTime);
      } else {
        pendingSeekRef.current = true;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (prevXRef.current === null) {
        prevXRef.current = e.clientX;
        return;
      }
      const delta = e.clientX - prevXRef.current;
      prevXRef.current = e.clientX;
      scrubByDelta(delta);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        prevXRef.current = e.touches[0].clientX;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const currentX = e.touches[0].clientX;
      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }
      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;
      scrubByDelta(delta);
    };

    window.addEventListener('mousemove', handleMouseMove, {passive: true});
    window.addEventListener('touchstart', handleTouchStart, {passive: true});
    window.addEventListener('touchmove', handleTouchMove, {passive: true});

    return () => {
      clearSeekTimeout();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [videoFailed]);

  const handleSeeked = () => {
    if (seekTimeoutRef.current !== null) {
      window.clearTimeout(seekTimeoutRef.current);
      seekTimeoutRef.current = null;
    }

    const video = videoRef.current;
    if (!video) {
      isSeekingRef.current = false;
      pendingSeekRef.current = false;
      return;
    }

    if (pendingSeekRef.current) {
      pendingSeekRef.current = false;
      if (Math.abs(video.currentTime - targetTimeRef.current) > 0.005) {
        try {
          video.currentTime = targetTimeRef.current;
          return;
        } catch {
          isSeekingRef.current = false;
          return;
        }
      }
    }

    isSeekingRef.current = false;
  };

  return (
    <>
      {videoFailed ? (
        <img
          src={heroPoster}
          alt="A.R.I.A character backdrop"
          className="fixed inset-0 z-0 w-full h-full object-cover object-[70%_center] pointer-events-none select-none"
        />
      ) : (
        <video
          ref={videoRef}
          poster={heroPoster}
          muted
          playsInline
          preload="auto"
          onSeeked={handleSeeked}
          onError={() => setVideoFailed(true)}
          className="fixed inset-0 z-0 w-full h-full object-cover object-[70%_center] pointer-events-none select-none"
        >
          <source src="/assets/hero_scrub.mp4" type="video/mp4" />
          <source src="/assets/hero_scrub.webm" type="video/webm" />
        </video>
      )}
      <div
        className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-transparent md:bg-gradient-to-r md:from-black/25 md:via-transparent md:to-transparent"
        aria-hidden="true"
      />
    </>
  );
}
