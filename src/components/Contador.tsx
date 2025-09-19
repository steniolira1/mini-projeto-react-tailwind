import { useState } from "react";

export default function Contador() {
  const [contador, setContador] = useState<number>(0)

  return (
    <div className="bg-gray-100 rounded-xl shadow-md p-6 text-center w-64 hover:shadow-lg transition">
      <h2 className="text-lg font-semibold">Contador de clicks</h2>
      <p className="text-3xl font-bold text-gray-700 my-4">{contador}</p>
      <button 
        onClick={() => setContador(contador + 1)} 
        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition"
      >
        Click aqui
      </button>
    </div>
  );
}
