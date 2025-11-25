
export default function About() {
  return (
<section className="py-24  text-gray">
  <div className="max-w-4xl mx-auto text-center px-6">

    <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Om BackaBBQ</h2>
    <div className="w-20 h-1 bg-gray-800 mx-auto mb-8"></div>

    <p className="text-lg font-sans leading-relaxed text-gray mb-10">
      Vi hämtar de finaste kryddorna från hela världen och för 
      dem direkt till ditt kök. Varje kryddblandning skapas med
      precision för att säkerställa kvalitet, arom och en oförglömlig smak.
    </p>

    <div className="rounded-2xl overflow-hidden shadow-xl shadow-black/40 max-w-2xl mx-auto">
      <img src="/jos-rub.JPG" alt="Backa BBQ" className="w-full object-cover" />
    </div>

  </div>
</section>

  )
}
