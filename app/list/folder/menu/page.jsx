import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";

export default function Menu() {
  // ==================== DATA ITEMS (Harus di luar return) ====================
  
  // 1. MACADAMANIA ITEMS
  const macadamaniaItems = [
    {
      id: 1,
      name: 'Double Sea Salt Macadamia Latte',
      tag: 'NEW',
      tagType: 'badge-pink',
      bgType: 'bg-brown',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/03/Latte-Gula-Aren-600x600.png',
    },
    {
      id: 2,
      name: 'Iced Shaken Macadamia Latte',
      tag: 'NEW',
      tagType: 'badge-pink',
      bgType: 'bg-brown',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Iced-Shaken-Macadamia-Latte-1-600x600.jpg',
    },
    {
      id: 3,
      name: 'Macadamia Latte',
      tag: 'POPULAR NOW',
      tagType: 'badge-yellow',
      bgType: 'bg-brown',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Macadamia-Latte-1-600x600.jpg',
    },
    {
      id: 4,
      name: 'Macadamia Matcha',
      tag: 'NEW',
      tagType: 'badge-pink',
      bgType: 'bg-brown',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Macadamia-Matcha-600x600.jpg',
    },
  ];

  // 2. SIGNATURES ITEMS
  const signatureItems = [
    {
      id: 5,
      name: 'Gula Aren Latte',
      bgType: 'bg-gray',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Macadamia-Matcha-600x600.jpg',
    },
    {
      id: 6,
      name: 'Sea Salt Gula Aren Latte',
      bgType: 'bg-gray',
      image: 'https://flash-coffee.com/wp-content/uploads/2025/03/Seasalt-Latte-Gula-Aren-600x600.png',
    },
    {
      id: 7,
      name: 'Macadamia Latte',
      tag: 'POPULAR NOW',
      tagType: 'badge-yellow',
      bgType: 'bg-brown',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Macadamia-Latte-600x600.jpg',
    },
    {
      id: 8,
      name: 'Cheese Topped Gula Aren Latte',
      bgType: 'bg-gray',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Cheese-Topped-Latte-Gula-Aren-600x600.png',
    },
  ];

  // 3. BLACK ITEMS
  const blackItems = [
    {
      id: 9,
      name: 'Espresso',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Espresso-1-600x600.png',
    },
    {
      id: 10,
      name: 'Americano',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Americano-with-Specialty-Blend-1-600x600.png',
    },
    {
      id: 11,
      name: 'Americano with Specialty Blend',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Americano-with-Specialty-Blend-600x600.png',
    },
    {
      id: 12,
      name: 'Yuzu Americano',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Americano-Yuzu-600x600.png',
    },
    {
      id: 13,
      name: 'Yuzu Espresso Tonic',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Yuzu-Espresso-Tonic-600x600.png',
    },
  ];

  // 4. WHITE ITEMS
  const whiteItems = [
    {
      id: 14,
      name: 'Latte',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Yuzu-Espresso-Tonic-600x600.png',
    },
    {
      id: 15,
      name: 'Latte with Specialty Blend',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Yuzu-Espresso-Tonic-600x600.png',
    },
    {
      id: 16,
      name: 'Cappuccino',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Cappuccino-300x300.png',
    },
    {
      id: 17,
      name: 'Caramel Macchiato',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Cappuccino-300x300.png',
    },
    {
      id: 18,
      name: 'Iced Caramel Coffee',
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=400&auto=format&fit=crop',
    },
    {
      id: 19,
      name: 'Iced Dolce Coffee',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Iced-Caramel-Coffee-300x300.png',
    },
    {
      id: 20,
      name: 'Matcha Espresso Latte',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Iced-Caramel-Coffee-300x300.png',
    },
  ];

  // 5. NON-COFFEE ITEMS
  const nonCoffeeItems = [
    {
      id: 21,
      name: 'Classic Chocolate',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Iced-Caramel-Coffee-300x300.png',
    },
    {
      id: 22,
      name: 'Chocolate Matcha',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Chocolate-Matcha-300x300.png',
    },
    {
      id: 23,
      name: 'Matcha Latte',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Chocolate-Matcha-300x300.png',
    },
    {
      id: 24,
      name: 'Whipped Strawberry Matcha',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Whipped-Strawberry-Matcha-300x300.png',
    },
  ];

  // 6. TEAS ITEMS
  const teaItems = [
    {
      id: 25,
      name: 'Milk Tea',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Milk-Tea-300x300.png',
    },
    {
      id: 26,
      name: 'Butterfly Pea Milk Tea',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Butterfly-Pea-Milk-Tea-300x300.png',
    },
    {
      id: 27,
      name: 'English Breakfast Tea',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-English-Breakast-Tea-300x300.png',
    },
    {
      id: 28,
      name: 'Pure Chamomile Tea',
      image: 'https://flash-coffee.com/wp-content/uploads/2026/05/3PD-Pure-Chamomile-Tea-300x300.png',
    },
  ];

  // ==================== TAMPILAN JSX (return) ====================
  return (
    <div className="min-h-screen w-full bg-[#FAF8F5] text-black font-sans pb-24 m-0 p-0">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <div className="w-full h-380px md:h-450px overflow-hidden relative">
        <img
          src="/CoffeeBenner.png"
          alt="Coffee Extraction"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* CATEGORY TABS */}
      <div className="mt-10 text-center px-5">
        <div className="flex justify-center gap-20 md:gap-44 mb-4">
          <button className="text-3xl font-black tracking-wider text-black uppercase underline underline-offset-8 decoration-3">
            DRINKS
          </button>
        </div>
        <hr className="border-t border-gray-300 w-[85%] mx-auto" />
      </div>

      {/* DESCRIPTION */}
      <div className="max-w-850px mx-auto mt-8 px-5 text-center">
        <p className="text-lg md:text-xl italic font-normal leading-relaxed text-[#1A1A1A]">
          Freshly roasted, expertly blended beans, handcrafted just for you. A rich fusion of Brazilian and Sumatra Mandheling, bold, balanced, and brewed with pride, one sip at a time.
        </p>
      </div>

      {/* MENU SECTIONS */}

      {/* 1. MACADAMANIA */}
      <section className="max-w-6xl mx-auto mt-20 px-5">
        <h2 className="text-3xl md:text-4xl font-black text-center tracking-widest mb-10 uppercase">
          MACADAMANIA
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {macadamaniaItems.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className="w-full aspect-square bg-gradient from-[#7A2E12] to-[#421607] relative rounded-sm overflow-hidden flex items-center justify-center p-4">
                {item.tag && item.tagType === 'badge-pink' && (
                  <span className="absolute top-6 left-3 bg-[#FF2A7A] text-white text-[10px] md:text-xs font-black px-2.5 py-1 rounded-full uppercase transform -rotate-12 shadow-md z-10">
                    {item.tag}
                  </span>
                )}
                {item.tag && item.tagType === 'badge-yellow' && (
                  <span className="absolute top-6 left-3 bg-[#FFB800] text-black text-[9px] md:text-[10px] font-black px-2 py-1 rounded-full uppercase transform -rotate-12 shadow-md z-10 flex items-center gap-1">
                    {item.tag}
                  </span>
                )}
                <img src={item.image} alt={item.name} className="h-4/5 object-contain drop-shadow-2xl" />
              </div>
              <p className="mt-3 text-xs md:text-sm font-bold text-center text-gray-900 max-w-200px">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. SIGNATURES */}
      <section className="max-w-6xl mx-auto mt-20 px-5">
        <h2 className="text-3xl md:text-4xl font-black text-center tracking-widest mb-10 uppercase">
          SIGNATURES
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {signatureItems.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className={`w-full aspect-square relative rounded-sm overflow-hidden flex items-center justify-center p-4 ${item.bgType === 'bg-brown' ? 'bg-gradient from-[#7A2E12] to-[#421607]' : 'bg-[#D2D2D2]'}`}>
                {item.tag && item.tagType === 'badge-yellow' && (
                  <span className="absolute top-6 left-3 bg-[#FFB800] text-black text-[9px] md:text-[10px] font-black px-2 py-1 rounded-full uppercase transform -rotate-12 shadow-md z-10 flex items-center gap-1">
                    {item.tag}
                  </span>
                )}
                <img src={item.image} alt={item.name} className="h-4/5 object-contain drop-shadow-2xl" />
              </div>
              <p className="mt-3 text-xs md:text-sm font-bold text-center text-gray-900 max-w-200px">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BLACK */}
      <section className="max-w-6xl mx-auto mt-20 px-5">
        <h2 className="text-3xl md:text-4xl font-black text-center tracking-widest mb-10 uppercase">
          BLACK
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {blackItems.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className="w-full aspect-square bg-[#D2D2D2] relative rounded-sm overflow-hidden flex items-center justify-center p-4">
                <img src={item.image} alt={item.name} className="h-4/5 object-contain drop-shadow-2xl" />
              </div>
              <p className="mt-3 text-xs md:text-sm font-bold text-center text-gray-900 max-w-200px">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHITE */}
      <section className="max-w-6xl mx-auto mt-20 px-5">
        <h2 className="text-3xl md:text-4xl font-black text-center tracking-widest mb-10 uppercase">
          WHITE
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {whiteItems.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className="w-full aspect-square bg-[#D2D2D2] relative rounded-sm overflow-hidden flex items-center justify-center p-4">
                <img src={item.image} alt={item.name} className="h-4/5 object-contain drop-shadow-2xl" />
              </div>
              <p className="mt-3 text-xs md:text-sm font-bold text-center text-gray-900 max-w-200px">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. NON-COFFEE */}
      <section className="max-w-6xl mx-auto mt-20 px-5">
        <h2 className="text-3xl md:text-4xl font-black text-center tracking-widest mb-10 uppercase">
          NON-COFFEE
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {nonCoffeeItems.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className="w-full aspect-square bg-[#D2D2D2] relative rounded-sm overflow-hidden flex items-center justify-center p-4">
                <img src={item.image} alt={item.name} className="h-4/5 object-contain drop-shadow-2xl" />
              </div>
              <p className="mt-3 text-xs md:text-sm font-bold text-center text-gray-900 max-w-200px">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TEAS */}
      <section className="max-w-6xl mx-auto mt-20 px-5">
        <h2 className="text-3xl md:text-4xl font-black text-center tracking-widest mb-10 uppercase">
          TEAS
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {teaItems.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className="w-full aspect-square bg-[#D2D2D2] relative rounded-sm overflow-hidden flex items-center justify-center p-4">
                <img src={item.image} alt={item.name} className="h-4/5 object-contain drop-shadow-2xl" />
              </div>
              <p className="mt-3 text-xs md:text-sm font-bold text-center text-gray-900 max-w-200px">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}