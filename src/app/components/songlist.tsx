"use client";
import React, { useEffect, useState } from "react";
import { songmetadata } from "@/utils/songlist";
import { QueueIcon } from "@phosphor-icons/react";
import { set } from "date-fns";
type song = {
  name: string;
  description: string;
  file: string;
  thumbnail?: string;
};

type Props = {
  onPlay: (song: song, queue : song[]) => void;
  
};

type songmetadata = {
  id: number;
  name: string;
  description: string;
  file: string;
  thumbnail?: string;
};
const Songlist = ({ onPlay }: Props) => {
  const [play, setplay] = useState<boolean>(false);
  const [show, setShow] = useState<boolean>(false);
  const [queue, isQueued] = useState<typeof songmetadata>([]);

 

  

  const toggleQueue = (song: songmetadata) => {
    isQueued((prev) =>
      prev.some((s) => s.file === song.file)
        ? prev.filter((s) => s.file !== song.file)
        : [...prev, song]

    )    
  };
  useEffect(() => { 
    console.log('queue updated', queue)
  }, [queue])

  const handleaudio = () => {
    setplay(true);
    setShow(true);
  };

  return (
    <div className="h-full ">
      <div className="p-2">
        <ul>
          {songmetadata.map((song, index) =>{
            const isInqueue = queue.some((s) => s.file == song.file )
           return  (
            
            <div className="bg-black mt-2 p-2 grid grid-cols-2" key={index}>
              <div>
                <div>
                  <span
                    onClick={() => onPlay(song, queue)}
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
                <div onClick={() => toggleQueue(song)}>
                  {isInqueue ? (
                    <QueueIcon
                      size={32}
                      className="text-green-500 cursor-pointer"
                    />
                  ) : (
                    <QueueIcon
                      size={32}
                      className="text-gray-500 cursor-pointer"
                    />
                  )}
                </div>
              </div>
            </div>
          )})}
        </ul>
      </div>
    </div>
  );
};

export default Songlist;
