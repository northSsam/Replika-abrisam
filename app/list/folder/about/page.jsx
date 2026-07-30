import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";

export default function Home() {
  return (
      <>
    <Navbar />

    <main className="bg-white min-h-screen px-16 py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">

        {/* Left */}
        <div>
          <h1 className="text-7xl text-black uppercase leading-tight">
            Welcome To
            <br />
            Flash.
          </h1>
        </div>

        {/* Right */}
        <div className="text-black">
        <div>
          <h2 className="text-xl font-bold uppercase mb-8">
            More Than Coffee... It's A Lifestyle.
          </h2>

          <p className="text-lg leading-9 mb-8">
            Founded in 2019 in Indonesia, Flash Coffee was built for a new
            generation of hustlers, dreamers, and go-getters.
          </p>

          <p className="text-lg leading-9 mb-8">
            We're not just serving coffee, we're serving culture and
            community. Every cup is handcrafted with premium ingredients to
            deliver the best coffee experience every day.
          </p>

          <p className="text-lg leading-9 mb-8">
            Every item we serve represents confidence, creativity, and the
            spirit of modern Indonesia. Our goal is to make quality coffee
            accessible to everyone.
          </p>

          <p className="text-lg leading-9 mb-10">
            Visit one of our stores across Indonesia or order through our
            mobile app and enjoy your favorite coffee anytime, anywhere.
          </p>

          <hr className="border-gray-400 mb-10" />

          <div className="grid grid-cols-2 gap-y-6 text-lg font-bold uppercase">
            <a href="#" className="hover:underline">
              Careers
            </a>

            <a href="#" className="hover:underline">
              Partnerships
            </a>

            <a href="#" className="hover:underline">
              Brand Book
            </a>

            <a href="#" className="hover:underline">
              Real Estate
            </a>

            <a href="#" className="hover:underline">
              Store Design
            </a>

            <a href="#" className="hover:underline">
              Catering & Event
            </a>

            <a href="#" className="hover:underline">
              Community
            </a>

            <a href="#" className="hover:underline">
              Request Media Kit
            </a>
          </div>
        </div>
          </div>


      </div>
    </main>
    </>
  );
}