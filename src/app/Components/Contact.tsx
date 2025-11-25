export default function Contact() {
  return (
    <section id="contact" className="py-24 text-gray">
      <div className="max-w-4xl mx-auto text-center px-6">

        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">
          Kontakta oss
        </h2>
        <div className="w-20 h-1 bg-gray-800 mx-auto mb-8"></div>

        <p className="text-lg font-sans leading-relaxed text-graymb-10">
          Har du frågor, större beställningar eller speciella önskemål?<br />Vi finns här för att hjälpa dig.
        </p>

        <div className="rounded-2xl overflow-hidden shadow-xl shadow-black/40 max-w-2xl mx-auto mb-10">
          <img
            src="/LNS03730.JPG"
            alt="Contact"
            className="w-full object-cover"
          />
        </div>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=info@backabbq.com"
          className="inline-block bg-orange-600 hover:bg-orange-700 
                     text-white px-8 py-4 rounded-xl text-lg font-medium
                     transition shadow-lg hover:shadow-2xl"
        >
          Kontakta Oss
        </a>

      </div>
    </section>
  );
}