Notas código

<section className="max-w-3xl lg:max-w-5xl mx-auto px-6 py-12 grid gap-5 grid-cols-[repeat(auto-fit,minmax(13.75rem,1fr))]">

browser decide quantas colunas em função do espaço (13.75 rem x 16px = 220px)
1 fr - Fr is a fractional unit and 1fr is for 1 part of the available space.

em - When used on font-size: 1em is equal to the font size of the element's parent container.
rem - em em relação ao root elemente o que, normalmente equivale a 16px

    <h2 className='col-span-full font-bold text-2xl py4'>Grid Dinâmico</h2>
        <Card00
            cardImg={cardImg01}
            titulo="Manutenção Preventiva" />
        <Card00
