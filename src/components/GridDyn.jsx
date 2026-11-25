import cardImg01 from '../assets/card01.webp'
import cardImg02 from '../assets/card02.webp'
import Card00 from "./Card00";

export default function GridDyn(){
    return (
        <section className="max-w-3xl lg:max-w-5xl mx-auto px-6 py-12 grid gap-5 grid-cols-[repeat(auto-fit,minmax(13.75rem,1fr))]">
            <h2 className='col-span-full font-bold text-2xl py4'>Grid Dinâmico</h2>
                <Card00 
                    cardImg={cardImg01}
                    titulo="Manutenção Preventiva" />
                <Card00
                    cardImg={cardImg02}
                    titulo="Reparação de Motor" />
                <Card00 
                    cardImg={cardImg01}
                    titulo="Reparação de Elétrico" />
                <Card00
                    cardImg={cardImg01}
                    titulo="Reparador Top Motor" />

        </section>
    )
}