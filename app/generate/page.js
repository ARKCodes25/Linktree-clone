"use client";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useSearchParams } from 'next/navigation'

const Generate = () => {
  const searchParams = useSearchParams()
  const notify = () => toast("Wow so easy!");

  // const [link, setlink] = useState("");
  // const [linktext, setlinktext] = useState("");
  const [links, setLinks] = useState([{ link: "", linktext: "" }]);
  const [linkpic, setlinkpic] = useState("");
  const [desc, setdesc] = useState("")
  const [handle, sethandle] = useState(searchParams.get("handle"));

  const handleChange = (index, link, linktext) => {
    setLinks((prevLinks) => {
      return prevLinks.map((item, i) => {
        if (i == index) {
          return { link, linktext };
        } else {
          return item;
        }
      });
    });
  };

  const addLink = () => {
    setLinks(links.concat([{ link: "", linktext: "" }]));
  };

  const submitLinks = async (text, link) => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      links: links,
      handle: handle,
      linkpic: linkpic,
      desc: desc
    });

    console.log(raw);

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    const r = await fetch("http://localhost:3000/api/add", requestOptions);
    const result = await r.json();
   if(result.success){
     toast.success(result.message);
     setlinkpic("");
     setLinks([]);
     sethandle("");
     setdesc("");
   }
   else{
    toast.error(result.message)
   }
    // setlink();
    // setlinktext();
    // sethandle();
    // setlinkpic();
  };
  return (
    <div className="bg-linear-to-r from-pink-900 via-pink-500 to-pink-200 min-h-screen grid grid-cols-2 ">
      <div className="col1 flex justify-center items-center flex-col ">
        <h1 className="font-bold text-2xl p-5 mt-30 shadow-lg">
          Create your BitTree
        </h1>
        <div className="flex flex-col gap-2 m-2">
          <h2 className="font-normal z-10 text-xl m-1 text-white shadow-xs">
            Step 1 : Claim your handle
          </h2>
          <div className="mx-4">
            <input
              value={handle || ""}
              onChange={(e) => {
                sethandle(e.target.value);
              }}
              className="px-4 py-2 w-[35vw] focus:outline-fuchsia-400 hover:bg-pink-300 text-white hover:text-black"
              type="text"
              placeholder="Choose your handle"
            />
          </div>
          <h2 className="font-normal z-10 text-xl m-1 text-white shadow-xs">
            Step 2 : Add link
          </h2>
          <div className="item flex flex-col flex-wrap gap-4">
            {links &&
              links.map((items, index) => {
                return (
                  <div key={index} className="inputs flex mx-4 flex-col">
                    <input
                        value={items.linktext || ""}
                        onChange={e => {
                          handleChange(index, items.link, e.target.value);
                        }}
                        className="px-4 py-2 my-2 w-[12.5vw] focus:outline-fuchsia-400 hover:bg-pink-300 text-white hover:text-black"
                        type="text"
                        placeholder="Enter linktext"
                      />
                      <input
                        value={items.link || ""}
                        onChange={e => {
                          handleChange(index, e.target.value, items.linktext);
                        }}
                        className="px-4 py-2 my-2 w-[12.5vw] focus:outline-fuchsia-400 hover:bg-pink-300 text-white hover:text-black"
                        type="text"
                        placeholder="Enter link"
                      />
                      
                  </div>
                );
              })}
            <button
              onClick={() => addLink()}
              className="px-6 py-3 mx-60 bg-black text-white font-semibold rounded-full shadow-md hover:bg-pink-300 hover:text-black transition">
              Add
            </button>
          </div>
          <h2 className="font-normal z-10 text-xl m-1 text-white shadow-xs">
            Step 3 : Add pictures and finalize
          </h2>
          <div className="item flex">
            <div className="mx-4">
              <input
                value={linkpic || ""}
                onChange={(e) => {
                  setlinkpic(e.target.value);
                }}
                className="px-4 py-2 w-[12.5vw] focus:outline-fuchsia-400 hover:bg-pink-300 text-white hover:text-black"
                type="text"
                placeholder="Add link to your picture"
              />
              <input
                value={desc || ""}
                onChange={(e) => {
                  setdesc(e.target.value);
                }}
                className="px-4 py-2 w-[12.5vw] focus:outline-fuchsia-400 hover:bg-pink-300 text-white hover:text-black"
                type="text"
                placeholder="Add description"
              />
            </div>
            <button
            disabled={linkpic == "" || handle == "" || links[0].linktext==""}
              onClick={submitLinks}
              className="px-6 py-3 bg-black text-white font-semibold rounded-full shadow-md hover:bg-pink-300 hover:text-black transition">
              Create yout BitTree
            </button>
          </div>
          <button onClick={notify}>Notify!</button>
          <ToastContainer />
        </div>
      </div>
      <div className="col2 w-full h-screen">
        <img
          alt="Banner"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover"
          src="/Bannerlogin.webp"
        />
      </div>
    </div>
  );
};

export default Generate;
