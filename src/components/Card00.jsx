import cardImg00 from '../assets/card01.webp'

export default function Card00({cardImg, titulo}){
    return (
        <div className="relative px-3 py-3 overflow-hidden rounded-lg">
             <img 
    src={cardImg} className="absolute inset-0 object-cover" alt="Background" />

  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

    <div class="relative z-10 flex flex-col items-center justify-center text-white text-center px-4 pt-6">

    <h1 class="text-2xl md:text-3xl font-bold mb-4">{titulo}</h1>

    <p class="md:text-lg mb-6 max-w-2xl">
        Garantimos que o seu carro está sempre em ótimas condições com a nossa manutenção preventiva detalhada.</p>

    <button class="bg-amber-500 hover:bg-amber-600 hover:scale-105 transition transform px-6 py-3 rounded-xl shadow-lg">
      Saber Mais</button>

  </div>

        </div>
    )
}