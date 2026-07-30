import heroBanner from "@/app/components/heroBanner";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";

export default function Merch() {
  // 1. MERCHANDISE UTAMA
    

  const mainMerchItems = [
    {
      id: 1,
      name: 'Coffee Capsules Custom Blend',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/05/custom-blend-app-2-300x184.png',
    },
    {
      id: 2,
      name: 'Coffee Capsules Origins Specialty Blend',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/05/custom-blend-app-2-300x184.png',
    },
    {
      id: 3,
      name: 'Flash Cup 12oz Black',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/05/APP-Merch-Cup-Black-12oz-2-300x184.png',
    },
    {
      id: 4,
      name: 'Flash Cup 12oz Silver',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/04/APP-Merch-Cup-Silver-12oz-300x184.png',
    },
    {
      id: 5,
      name: 'Flash Mug 14oz',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/04/APP-Merch-Mug-14oz-300x184.png',
    },
    {
      id: 6,
      name: 'Flash Bottle 16oz',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/04/APP-Merch-Bottle-Black-16oz-300x184.png',
    },
    {
      id: 7,
      name: 'Flash Canteen 16oz Black',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/04/APP-Merch-Canteen-Black-16oz-300x184.png',
    },
    {
      id: 8,
      name: 'Flash Canteen 16oz Silver',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/04/APP-Merch-Canteen-Silver-16oz-300x184.png',
    },
    {
      id: 9,
      name: 'Flash Big Tumbler 400oz Black',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/04/APP-Merch-Big-Tumbler-Black-40oz-300x184.png',
    },
    {
      id: 10,
      name: 'Flash Big Tumbler 400oz Silver',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/04/APP-Merch-Big-Tumbler-Grey-40oz-300x184.png',
    },
    {
      id: 11,
      name: 'Flash Big Tumbler 400oz Navy',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/04/APP-Merch-Big-Tumbler-Navy-40oz-300x184.png',
    },
    {
      id: 12,
      name: 'Flash Jakarta Hoodie Black',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/04/FLASH-JAKARTA-HOODIE-BLACK-1-300x184.png',
    },
    {
      id: 13,
      name: 'Flash Jakarta Tee Black',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/04/FLASH-JAKARTA-TEE-BLACK-300x184.png',
    },
    {
      id: 14,
      name: 'Flash Jakarta Tee White',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/04/CUPPY-MASCOT-TEE-BLACK-300x184.png',
    },
    {
      id: 15,
      name: 'Cuppy Mascot Tee Black',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/04/CUPPY-MASCOT-TEE-BLACK-300x184.png',
    },
    {
      id: 16,
      name: 'Cuppy Mascot Tee White',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/04/CUPPY-MASCOT-TEE-WHITE-300x184.png',
    },
  ];

  // 2. FLASH COFFEE X DOPPER - INSULATED 1L & 580ML
  const dopper580Items = [
    {
      id: 17,
      name: 'Dopper Insulated 1L Blazing Black',
      bgColor: 'bg-[#3A3837]',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Dopper-BlazingBlack-300x300.png',
    },
    {
      id: 18,
      name: 'Dopper Insulated 580ml Blazing Black',
      bgColor: 'bg-[#3A3837]',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Dopper-BlazingBlack-1-300x300.png',
    },
    {
      id: 19,
      name: 'Dopper Insulated 580ml Silver',
      bgColor: 'bg-[#4B90B8]',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Dopper-BlazingBlack-1-300x300.png',
    },
    {
      id: 20,
      name: 'Dopper Insulated 580ml Pelican Pink',
      bgColor: 'bg-[#4B90B8]',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Dopper-BlazingBlack-1-300x300.png',
    },
    {
      id: 21,
      name: 'Dopper Insulated 580ml Green Lagoon',
      bgColor: 'bg-[#4B90B8]',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Dopper-GreenLagoon-300x300.png',
    },
  ];

  // 3. FLASH COFFEE X DOPPER - INSULATED 350ML
  const dopper350Items = [
    {
      id: 22,
      name: 'Dopper Insulated 350ml Blazing Black',
      bgColor: 'bg-[#3A3837]',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Dopper-GreenLagoon-300x300.png',
    },
    {
      id: 23,
      name: 'Dopper Insulated 350ml Silver',
      bgColor: 'bg-[#4B90B8]',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Dopper-GreenLagoon-300x300.png',
    },
    {
      id: 24,
      name: 'Dopper Insulated 350ml Pelican Pink',
      bgColor: 'bg-[#4B90B8]',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Dopper-PelicanPink-1-300x300.png',
    },
    {
      id: 25,
      name: 'Dopper Insulated 350ml Green Lagoon',
      bgColor: 'bg-[#4B90B8]',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Dopper-GreenLagoon-1-300x300.png',
    },
    {
      id: 26,
      name: 'Dopper Insulated 350ml Bottlenose Blue',
      bgColor: 'bg-[#4B90B8]',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Dopper-BottlenoseBlue-300x300.png',
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#FAF8F5] text-black font-sans pb-24 m-0 p-0">
      <Navbar></Navbar>
      {/* ================= HERO BANNER ================= */}
      <div className="w-full h-380px md:h-450px overflow-hidden relative">
        <img
          src="/MerchBenner.png"
          alt="Flash Coffee Merch Banner"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* ================= 1. MERCHANDISE SECTION ================= */}
      <section className="max-w-6xl mx-auto mt-12 px-5">
        <h2 className="text-3xl md:text-4xl font-black text-center tracking-widest mb-10 uppercase">
          MERCHANDISE
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {mainMerchItems.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className="w-full aspect-square bg-[#D2D2D2] relative rounded-sm overflow-hidden flex items-center justify-center p-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-4/5 object-contain drop-shadow-md"
                />
              </div>
              <p className="mt-3 text-xs md:text-sm font-bold text-center text-gray-900 max-w-200px">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 2. FLASH COFFEE X DOPPER SECTION ================= */}
      <section className="max-w-6xl mx-auto mt-20 px-5">
        <h2 className="text-3xl md:text-4xl font-black text-center tracking-widest mb-10 uppercase">
          FLASH COFFEE X DOPPER
        </h2>

        {/* Group 1: Insulated 1L & 580ml */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
          {dopper580Items.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <div
                className={`w-full aspect-square relative rounded-sm overflow-hidden flex items-center justify-center p-4 ${item.bgColor}`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-4/5 object-contain drop-shadow-lg"
                />
              </div>
              <p className="mt-3 text-xs md:text-sm font-bold text-center text-gray-900 max-w-200px">
                {item.name}
              </p>
            </div>
          ))}
        </div>

        {/* Group 2: Insulated 350ml */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {dopper350Items.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <div
                className={`w-full aspect-square relative rounded-sm overflow-hidden flex items-center justify-center p-4 ${item.bgColor}`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-4/5 object-contain drop-shadow-lg"
                />
              </div>
              <p className="mt-3 text-xs md:text-sm font-bold text-center text-gray-900 max-w-200px">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </section>
          <Footer/>
    </div>
  )
}