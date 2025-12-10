import ContactForm from "../Components/ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="py-24 text-black">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">
            Kontakta oss
          </h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto mb-8"></div>
          <p className="text-lg font-sans leading-relaxed text-gray-900">
            Har du frågor, större beställningar eller speciella önskemål?
            <br />Vi finns här för att hjälpa dig.
          </p>
        </div>

        {/* Side-by-side card */}
        <div className="flex flex-col md:flex-row bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/10">
          
          {/* Image */}
          <div className="md:w-1/2 w-full">
            <img
              src="/LNS03730.JPG"
              alt="Contact"
              className="w-full h-full object-cover md:min-h-[500px]"
            />
          </div>

          {/* Form */}
          <div className="md:w-1/2 w-full p-8">
            <ContactForm />
          </div>
        </div>

      </div>
    </section>
  );
}
