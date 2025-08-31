"use client";
import React, { useState } from "react";
import { songmetadata } from "@/utils/songlist";

type Props = {
  onPlay: (song: any) => void;
};

const Songlist = ({onPlay} : Props) => {
  const [play, setplay] = useState<boolean>(false);
  const [show, setShow] = useState<boolean>(false)
  const handleaudio = () => {
    setplay(true);
    setShow(true)
   
  };

  return (
    <div className="h-full ">
      <div className="p-2">
        <ul>
          {songmetadata.map((song, index) => (
            <div className="bg-black mt-2 p-2 grid grid-cols-2" key={index}>
              <div>
                <div>
                  <span
                    onClick={() =>onPlay(song)}
                    className="font-mono text-2xl hover:underline hover:cursor-pointer"
                  >
                    {song.name}
                  </span>
                  <div className="font-mono font-ligh text-xs">
                    {song.description}
                  </div>
                  <div className="text-xs font-mono text-white/40">
                    {song.file}
                  </div>
                </div>
                <div></div>
              </div>
              <div className=" border-white border-0 border-l-1 p-3.5">
                something
              </div>
            </div>
          ))}
        </ul>
       
      </div>
    </div>
  );
};

export default Songlist;
