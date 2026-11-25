import imagem00 from '../assets/oficina00_2048.webp'

export default function Hero00 () {

    return (
        <section class="relative mb-6 min-h-screen overflow-hidden">

 <img 
    src={imagem00}
    class="absolute inset-0 w-full h-full object-cover"
    alt="Background" />

  <div class="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

  <div class="relative z-10 flex flex-col items-center justify-center min-h-screen text-white text-center px-4 pt-20">

    <h1 class="text-4xl md:text-6xl font-bold mb-4 opacity-0 animate-[fadeUp_1s_ease-out_forwards]">
      Manutenção e Reparação de Automóveis
    </h1>

    <p class="text-lg md:text-xl mb-6 max-w-2xl opacity-0 animate-[fadeUp_1.5s_ease-out_forwards]">
      O seu carro em boas mãos</p>

    <button class="opacity-0 animate-[fadeUp_2s_ease-out_forwards] bg-amber-500 hover:bg-amber-600 hover:scale-105 transition transform px-6 py-3 rounded-xl shadow-lg">
      Faça a sua marcação
    </button>

  </div>
</section>


    )
}
