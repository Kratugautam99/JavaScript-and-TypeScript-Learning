import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex justify-center flex-col gap-4 items-center text-white min-h-[60vh] px-5 md:px-0">
        <div className="font-bold flex gap-6 md:gap-20 md:text-6xl justify-center items-center text-4xl">
          Get Me a Protein Shake 
          <span>
            <img className="invertImg" src="/tea.gif" width={88} alt="" />
          </span>
        </div>
        <p className="text-center md:text-lg text-gray-300">
          Fuel your creativity — one protein shake at a time 💪
        </p>
        <p className="text-center md:text-lg text-gray-400">
          A crowdfunding platform where your fans can buy you a protein shake. 
          Unleash the power of your community and get your projects funded.
        </p>
        <div className="flex gap-4 mt-4">
          <Link href={"/login"}>
            <button type="button" className="text-white bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 focus:ring-4 focus:outline-none focus:ring-orange-300 font-medium rounded-xl text-base px-6 py-3 text-center transition-all transform hover:scale-105 shadow-lg">
              🚀 Start Here
            </button>
          </Link>
          <Link href="/about">
            <button type="button" className="text-white border border-orange-500 hover:bg-orange-500/20 focus:ring-4 focus:outline-none focus:ring-orange-300 font-medium rounded-xl text-base px-6 py-3 text-center transition-all">
              📖 Read More
            </button>
          </Link>
        </div>
      </div>
      
      <div className="bg-white h-px opacity-10 my-8"></div>

      <div className="text-white container mx-auto pb-32 pt-14 px-10">
        <h2 className="text-3xl font-bold text-center mb-14 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
          Your Fans Can Fuel Your Journey
        </h2>
        <div className="flex flex-col md:flex-row gap-8 justify-around">
          <div className="item space-y-3 flex flex-col items-center justify-center text-center">
            <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full p-4">
              <img className="w-20 h-20" src="/man.gif" alt="" />
            </div>
            <p className="font-bold text-xl">Fans Want to Help</p>
            <p className="text-gray-400">Your fans are ready to support you</p>
          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center text-center">
            <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full p-4">
              <img className="w-20 h-20" src="/coin.gif" alt="" />
            </div>
            <p className="font-bold text-xl">Direct Contributions</p>
            <p className="text-gray-400">Your fans are willing to contribute financially</p>
          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center text-center">
            <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full p-4">
              <img className="w-20 h-20" src="/group.gif" alt="" />
            </div>
            <p className="font-bold text-xl">Creative Collaboration</p>
            <p className="text-gray-400">Your fans are ready to collaborate with you</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white h-px opacity-10 my-8"></div>

      <div className="text-white container mx-auto pb-32 pt-14 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold text-center mb-14 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
          Learn More About Us
        </h2>
        <div className="w-[90%] h-[40vh] md:w-[50%] md:h-[50vh] lg:w-[50%] lg:h-[55vh] rounded-xl overflow-hidden shadow-2xl">
          <iframe className="w-full h-full" src="https://www.youtube.com/embed/l8WCmx2G5bI?si=8NEiGaOzITMgFhtp" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
        </div>
      </div>
    </>
  );
}