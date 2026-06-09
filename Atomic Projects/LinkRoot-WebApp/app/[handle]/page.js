import Link from "next/link"
import clientPromise from "@/lib/mongodb"
import { notFound } from "next/navigation"

export default async function Page({ params }) {
  const { handle } = await params // ✅ await is required in Turbopack
  const client = await clientPromise
  const db = client.db("linkroot")
  const collection = db.collection("links")

  const item = await collection.findOne({ handle })
  if (!item) return notFound()

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-md mx-auto text-center">
        <div className="mb-4">
          <img
            src={item.pic || "https://via.placeholder.com/120"}
            alt="Profile"
            className="w-32 h-32 rounded-full mx-auto border-4 border-purple-500 object-cover"
          />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">@{item.handle}</h1>
        <p className="text-gray-400 mb-8">{item.desc || "Check out my links!"}</p>
        <div className="space-y-3">
          {item.links?.map((link, index) => (
            <Link key={index} href={link.link} target="_blank">
              <div className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-xl transition cursor-pointer">
                {link.linktext}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
