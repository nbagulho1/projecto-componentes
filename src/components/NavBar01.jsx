import logotipo from '../assets/auto-estrela-logo-360.png'
import NavMenuItem00 from './NavMenuItem00'

export default function NavBar01 (){
    return (
        <header class="fixed top-0 left-0 w-full z-20 bg-amber-600/30 backdrop-blur-md text-amber-500">
        <nav className='max-w-7xl mx-auto flex items-center justify-between px-6 py-4'>
            <div className='flex items-center gap-3 md:gap-6'><img src={logotipo} className="w-12 h-12 rounded-full" />
            <h1>AUTO ESTRELA</h1></div>

    <ul className="uppercase tracking-wider flex justify-between gap-4">
      <NavMenuItem00 caption="início" />
      <NavMenuItem00 caption="sobre" />
      <NavMenuItem00 caption="serviços" />
      <NavMenuItem00 caption="contato" /></ul>
    </nav></header>
    )
}