type CardProps = {
  title?: string
  description?: string
}

export default function Card({ 
  title = "Cartão Tailwind", 
  description = "Exemplo de componente estilizado com Tailwind" 
}: CardProps) {
  return (
    <div className="bg-white shadow-xl rounded-xl p-6 w-80 text-center hover:scale-105 transition">
      <h2 className="text-xl font-bold text-gray-800">{title}</h2>
      <p className="text-gray-600 mt-3">{description}</p>
      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition">
        Ação
      </button>
    </div>
  )
}
