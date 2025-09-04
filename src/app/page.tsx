"use client";
import Image from "next/image";
import { SocialIcon } from "react-social-icons";
import Songlist from "./components/songlist";
import { useState, useEffect } from "react";
import CustomPlayer from "./components/customplayer";

type song = {
  name: string;
  description: string;
  file: string;
  thumbnail?: string;
};

export default function Home() {
  const [showPlayer, setShowPlayer] = useState<boolean>(false);
  const [currentSong, setCurrentSong] = useState<song>();
  const [queue, setQueue] = useState<song[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Debug logging for state changes
  useEffect(() => {
    console.log("=== STATE UPDATE ===");
    console.log("Current song:", currentSong?.name);
    console.log("Current index:", currentIndex);
    console.log("Queue length:", queue.length);
    console.log("Full queue:", queue.map(s => s.name));
    console.log("==================");
  }, [currentSong, currentIndex, queue]);

  const handlePlay = (song: song, queuedSongs: song[]) => {
    console.log("=== HANDLE PLAY ===");
    console.log("Clicked song:", song.name);
    console.log("Queued songs:", queuedSongs.map(s => s.name));
    
    // Create a playlist that starts with the clicked song, followed by queued songs
    const playlist = [song, ...queuedSongs.filter(s => s.file !== song.file)];
    
    console.log("Final playlist:", playlist.map(s => s.name));
    
    setCurrentSong(song);
    setQueue(playlist);
    setCurrentIndex(0);
    setShowPlayer(true);
  };

  const handleNextSong = () => {
    console.log("=== HANDLE NEXT SONG ===");
    console.log("Current index before:", currentIndex);
    console.log("Queue length:", queue.length);
    console.log("Available songs:", queue.map((s, i) => `${i}: ${s.name}`));
    
    if (currentIndex < queue.length - 1) {
      const nextIndex = currentIndex + 1;
      const nextSong = queue[nextIndex];
      
      console.log("Moving to next song:");
      console.log("- Next index:", nextIndex);
      console.log("- Next song:", nextSong.name);
      
      setCurrentIndex(nextIndex);
      setCurrentSong(nextSong);
    } else {
      console.log("End of queue reached - no more songs");
      // Optionally handle end of queue
      // setShowPlayer(false); // Uncomment to hide player
    }
    console.log("====================");
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="h-[65vh] w-[30vw] bg-black text-white p-2 overflow-scroll">
        <div className="font-mono text-3xl text-green-500 flex flex-row gap-3 items-center">
          <span>
            <SocialIcon url="https://open.spotify.com/" />
          </span>
          Spotify
        </div>
        <hr className="mt-3.5" />
        <div className="h-full p-3">
          <Songlist onPlay={handlePlay} />
        </div>
       
        {showPlayer && currentSong && (
          <CustomPlayer 
            song={currentSong} 
            queued={queue} 
            onnextsong={handleNextSong}
          />
        )}
      </div>
    </div>
  );
}