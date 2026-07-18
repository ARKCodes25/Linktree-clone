"use client"
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
const router = useRouter()
const [text, settext] = useState("")

  const createTree = () => {
router.push(`/generate?handle=${text}`)
  }
  return (
    <main>
      <section className="bg-linear-to-r from-pink-400 via-pink-600 to-pink-800 min-h-screen grid grid-cols-2">
        <div className="w-[60vw]">
          <p className="text-black font-bold text-8xl pt-35 pr-35 pl-35 pb-5 w-[70vw]">A link in bio built for you.</p>
          <p className="text-black font-normal text-xl w-[70vw] pl-35 pr-35">Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.</p>
          <div className="btns flex gap-2 pl-35 pt-5">
            <input value={text}
              onChange={(e) => {
                settext(e.target.value)
              }}
              className="w-1/2 font-bold text-gray-500 bg-white rounded-md pt-3 pb-3 pr-8 pl-3 hover: outline-gray-700" type="text" placeholder="Enter your Handle" />
            <button
              onClick={() => createTree()}
              className="w-1/2 bg-black hover:bg-pink-950 text-white font-medium text-lg rounded-full pt-4 pb-4 pr-10 pl-10 text-shadow-md">Claim your BitTree</button>
          </div>
        </div>
        <div className="w-[40vw] flex justify-center items-center pl-45">
          <img
            alt="Poster"
            loading="eager"
            fetchPriority="high"
            className="w-100 h-125 rounded-3xl shadow-xl overflow-hidden"
            src="/Koy.webp"
          />
        </div>
      </section>
      <section className="bg-linear-to-r from-pink-800 via-pink-600 to-pink-400 min-h-screen">

      </section>
    </main>
  );
}
