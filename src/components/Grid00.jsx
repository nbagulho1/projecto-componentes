import cardImg01 from '../assets/card01.webp'
import cardImg02 from '../assets/card02.webp'
import Card00 from "./Card00"

export default function Grid00 (){
    return (
        <div className="grid lg:grid-cols-3 gap-3 md:gap-6 px-6 md:px-12 py-2 md:py-4">
            <Card00 
                cardImg={cardImg01}
                titulo="Manutenção Preventiva" />
            <Card00
                cardImg={cardImg02}
                titulo="Reparação de Motor" />
            <Card00 
                cardImg={cardImg01}
                titulo="Reparação de Elétrico" />
        </div>
    )

}