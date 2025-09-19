import Navbar from "./components/Navbar"
import Card from "./components/Card"
import Contador from "./components/Contador"

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex flex-col items-center">
      <Navbar />
      <div className="flex-1 w-full max-w-6xl mt-24 grid grid-cols-1 md:grid-cols-2 gap-8 place-items-center p-6">
        <Card />
        <Contador />
      </div>
    </div>
  )
}

export default App
