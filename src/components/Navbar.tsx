export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg fixed top-0 left-0 w-full z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3">
        <h1 className="text-2xl font-bold text-white">Mini Projeto</h1>
        <ul className="flex gap-6 font-medium">
          <li><a href="#" className="text-white hover:text-gray-300">Casa</a></li>
          <li><a href="#" className="text-white hover:text-gray-300">Sobre</a></li>
          <li><a href="#" className="text-white hover:text-gray-300">Contato</a></li>
        </ul>
      </div>
    </nav>
  )
}
