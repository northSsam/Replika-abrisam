export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10 p-8">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between gap-8">

          <div>
            <h2 className="text-xl font-bold mb-3">
              Our Goal:
            </h2>

            <p className="text-gray-300 max-w-md">
              Flash Coffee is the ultimate arena for coffee lovers! It allows you to grab all your favorite brews completely free of charge.
            </p>
          </div>


          <div>
            <h2 className="text-xl font-bold mb-3">
              Official Site:
            </h2>

            <p className="text-gray-300">
              Only trust the official site
            </p>
          </div>

        </div>


        <div className="border-t border-gray-700 mt-8 pt-5 text-center">

          <p className="text-gray-400">
            Our coffees are concentrated with zero flavor 
            lost, which keeps the cup size compact and extra rich.
          </p>

          <p className="text-gray-400 mt-3">
            © Copyright 2026 All Rights Reserved
          </p>

        </div>

      </div>
    </footer>
  );
}