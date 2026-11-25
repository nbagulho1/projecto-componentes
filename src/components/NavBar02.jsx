import logotipo from '../assets/logotipoWGCx192.png'

export default function NavBar02 (){
    return (
        <nav className='p-6 flex justify-between bg-gray-100 items-center'>
            <img src={logotipo} className="w-12 h-12 rounded-full" />
    <ul className="uppercase tracking-wider flex justify-between gap-4">
      <li className='me-auto'><a href="">Home</a></li>
      <li><a href="">Start Here</a></li>
      <li><a href="">Projects</a></li>
      <li><a href="">About</a></li></ul>
    </nav>
    )
}