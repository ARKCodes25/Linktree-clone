import clientPromise from "@/lib/mongodb";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const { handle } = await params;
  const client = await clientPromise;
  const db = client.db("BitTree");
  const collection = db.collection("links");

  
  const item = await collection.findOne({ handle: handle }); 

  if (!item) {
    return notFound();
  }


  return (
    <div className="min-h-screen bg-pink-900 flex items-center-safe justify-center-safe">
      {item && (
        <div>
          <div className="photo absolute top-40 right-100 flex flex-col items-center-safe justify-center-safe">
            <img
              className="w-20 h-20 rounded-full flex items-center-safe justify-center"
              src={item.linkpic}
              alt="profilepic"
            />
            <span className="font-bold text-white">@{item.handle}</span>
            <span className="font-normal text-white">{item.desc}</span>
          </div>

          <div className="link flex flex-col gap-4 mt-60 w-[30vw] text-center">
            {item.links.map((l, idx) => (
              <a
                key={idx}
                href={l.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-pink-950 font-semibold px-4 py-2 rounded-lg shadow hover:bg-pink-100 transition">
                {l.linktext}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
