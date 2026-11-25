export default function SugestaoIA() {
    return (<>

<header class="fixed top-0 left-0 w-full z-20 bg-black/30 backdrop-blur-md">
  <div class="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 text-white">
    

    <h2 class="text-xl font-bold">MyBrand</h2>

    <nav class="hidden md:flex gap-6">
      Sobre
      Serviços
      Contacto
    </nav>


    <button class="md:hidden">
      ☰
    </button>
  </div>
</header>

<section class="relative min-h-screen overflow-hidden">

 <img 
    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    class="absolute inset-0 w-full h-full object-cover"
    alt="Background" />

  <div class="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

  <div class="relative z-10 flex flex-col items-center justify-center min-h-screen text-white text-center px-4 pt-20">

    <h1 class="text-4xl md:text-6xl font-bold mb-4 opacity-0 animate-[fadeUp_1s_ease-out_forwards]">
      Explora o Mundo
    </h1>

    <p class="text-lg md:text-xl mb-6 max-w-2xl opacity-0 animate-[fadeUp_1.5s_ease-out_forwards]">
      Layout moderno com Tailwind, animações e navbar sticky.
    </p>

    <button class="opacity-0 animate-[fadeUp_2s_ease-out_forwards] bg-blue-500 hover:bg-blue-600 hover:scale-105 transition transform px-6 py-3 rounded-xl shadow-lg">
      Começar Agora
    </button>

  </div>
</section>


    
    
    </>)
}