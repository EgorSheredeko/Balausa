import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-4 antialiased selection:bg-gold-500">
      
      {/* Фоновый декоративный элемент (размытый свет) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-neutral-800 rounded-full blur-[120px] opacity-50"></div>
        <div className="absolute bottom-[10%] right-[0%] w-[30%] h-[30%] bg-neutral-900 rounded-full blur-[100px] opacity-40"></div>
      </div>

      <div className="relative z-10 w-full max-w-xl">
        {/* Карточка в стиле Лофт / Минимализм */}
        <div className="bg-[#111] border border-neutral-800 backdrop-blur-sm rounded-none p-1px shadow-2xl">
          
          <div className="p-8 md:p-12 border border-neutral-700/30 m-2">
            
            {/* Заголовок - Дорого/Богато */}
            <header className="mb-12">
              <span className="text-[10px] tracking-[0.3em] text-neutral-500 uppercase block mb-4">Personal Dedicated Page</span>
              <h1 className="text-4xl md:text-5xl font-extralight text-white tracking-tight leading-none">
                Привет, какая-то <span className="italic font-serif text-neutral-400 font-normal underline decoration-neutral-700 underline-offset-8">казашка</span>.
              </h1>
            </header>

            {/* Изображение с эффектом рамки */}
            <div className="relative group mb-12">
              <div className="absolute -inset-1 bg-gradient-to-tr from-neutral-800 to-neutral-500 opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative aspect-[4/5] overflow-hidden bg-neutral-900 border border-neutral-800">
                <Image 
                  src="/image1.jpg" 
                  alt="Premium"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out scale-105 group-hover:scale-100"
                />
              </div>
            </div>

            {/* Текст - Ироничный минимализм */}
            <article className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-[1px] bg-neutral-600 mt-4"></div>
                <p className="text-lg text-neutral-300 font-light leading-relaxed">
                  Этот сайт спроектирован исключительно для тебя. <br/>
                  <span className="text-white font-medium">Не уставай работать в Гиппо.</span>
                </p>
              </div>

              <div className="bg-neutral-900/50 p-6 border-l border-neutral-500 italic">
                <p className="text-neutral-400 text-sm leading-loose">
                  «Мое дело — уставать. Это тяжелая ноша, которую я беру на себя. Твое дело — работать, не покладая рук, во благо индустрии Гиппо».
                </p>
              </div>
            </article>

            {/* Подпись */}
            <footer className="mt-16 flex justify-between items-end">
              <div>
                <p className="text-[9px] uppercase tracking-[0.5em] text-neutral-600">Limited Edition</p>
                <p className="text-[9px] uppercase tracking-[0.5em] text-neutral-600">2024–∞</p>
              </div>
              <div className="text-neutral-500 text-[10px] font-serif italic">
                Sincere irony.
              </div>
            </footer>

          </div>
        </div>
      </div>
      
      {/* Нижняя надпись */}
      <div className="mt-8 text-neutral-800 text-[11px] tracking-tighter uppercase">
        Special for Hippo Employee of the Century
      </div>
    </main>
  );
}