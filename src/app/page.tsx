"use client";
import Image from "next/image";
import { SocialIcon } from "react-social-icons";
import Songlist from "./components/songlist";
import { useState } from "react";
import ReactAudioPlayer from 'react-audio-player';
import CustomPlayer from "./components/customplayer";

export default function Home() {
  const [showPlayer, setShowPlayer] = useState<boolean>(false);
  const [currentSong, setCurrentSong] = useState<any>(null);
  const handlePlay = (song: any) => {
    setCurrentSong(song);
    setShowPlayer(true);
  };
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="h-[65vh] w-[30vw] bg-black text-white p-2 overflow-scroll">
        <div className="font-mono text-3xl text-green-500 flex flex-row gap-3  items-center">
          <span>
            {" "}
            <SocialIcon url="https://open.spotify.com/"> </SocialIcon>
          </span>{" "}
          Spotify
        </div>
        <hr className="mt-3.5" />
        <div className="h-full p-3">
          <Songlist onPlay={handlePlay} />
        </div>
       
        {showPlayer && currentSong && (
  <CustomPlayer song={currentSong} />
)}
      </div>
    </div>
  );
}
