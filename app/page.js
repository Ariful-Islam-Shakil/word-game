"use client";
import Play from "@/components/Play";
import { useRepo } from "@/context/RepoContext";

export default function Home() {
  const {name, setName} = useRepo();
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
       My name is : {name}
       <Play></Play>
    </div>
  );
}
