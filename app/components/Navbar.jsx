export default function Navbar() {
  return (
    <nav className="bg-white w-full px-8 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold text-black">
        <span className="text-yellow-300">Flash</span> Coffee
      </h1>

      <ul className="flex gap-8 font-semibold">
        <li>
          <a
            href="/list/folder/about"
            className="text-black hover:text-yellow-300 transition"
          >
            About
          </a>
        </li>

        <li>
          <a
            href="/list/folder/menu"
            className="text-black hover:text-yellow-300 transition"
          >
            Menu
          </a>
        </li>
        <li>
          <a
            href="/list/folder/merch"
            className="text-black hover:text-yellow-300 transition"
          >
            Merch
          </a>
        </li>
      </ul>
    </nav>
  );
}