"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2 } from "lucide-react";
import Image from "next/image";

type song = {
  name: string;
  description: string;
  file: string;
  thumbnail?: string;
};

type Props = {
  song: song;
  queued: song[];
  onnextsong: () => void;
};

const CustomPlayer = ({ song, queued, onnextsong }: Props) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const updateProgressBar = (e: any) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = x / rect.width;
    const clamped = Math.max(0, Math.min(1, ratio));
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    audio.currentTime = clamped * audio.duration;
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    };

    const handleSongEnd = () => {
      console.log("Song ended, calling onnextsong"); // Debug log
      onnextsong();
    };

    const handleCanPlay = () => {
      console.log("Audio can play, attempting to play"); // Debug log
      if (isPlaying) {
        audio.play().catch(console.error);
      }
    };

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("ended", handleSongEnd);
    audio.addEventListener("canplay", handleCanPlay);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("ended", handleSongEnd);
      audio.removeEventListener("canplay", handleCanPlay);
    };
  }, [onnextsong, isPlaying]);

  // Reset state when song changes
  useEffect(() => {
    console.log("Song changed to:", song.name); // Debug log
    setIsPlaying(true);
    setProgress(0);
  }, [song]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="sticky bottom-0 z-50 bg-neutral-900 text-white p-3 flex items-center gap-4 border-t border-neutral-700">
      <div className="w-12 h-12 relative rounded overflow-hidden">
        <Image
          src={song.thumbnail || "/default.jpg"}
          alt={song.name}
          fill
          className="object-cover"
        />
      </div>
      {/** Song Info **/}
      <div className="flex flex-col flex-1">
        <span className="font-mono font-semibold">{song.name}</span>
        <span className="text-xs text-gray-400">{song.description}</span>
        {/** Progress Bar **/}
        <div
          className="w-full h-1 bg-gray-600 rounded mt-2 cursor-pointer"
          onClick={updateProgressBar}
        >
          <div
            className="h-1 bg-green-500 rounded"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      {/** Controls **/}
      <div className="flex items-center gap-3">
        <button
          onClick={togglePlay}
          className="p-2 rounded-full bg-green-500 text-black hover:bg-green-400"
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <Volume2 size={20} className="text-gray-300" />
      </div>
      {/** Hidden audio element - KEY PROP IS CRUCIAL **/}
      <audio 
        ref={audioRef} 
        src={`/songs/${song.file}`} 
        autoPlay 
        key={song.file} // This forces React to create a new audio element when song changes
      />
    </div>
  );
};

export default CustomPlayer;