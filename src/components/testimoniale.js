import Image from "next/image";

export default function Testimonial() {
  return (
    <div className="bg-[var(--color-background)] px-4 sm:px-6 lg:px-44 py-16 transition-colors duration-300" id="testimonial">
      
      {/* Titre de la section */}
      <div className="text-xl sm:text-2xl font-bold flex justify-center text-[var(--color-primary)] border-b-2 border-[var(--color-text)]/20 py-5">
        TESTIMONIAL
      </div>

      {/* Sous-titre */}
      <div className="font-medium py-5 text-center text-[var(--color-text)]">
        <h2 className="text-2xl font-bold py-5">
          What Our Customers Are Saying
        </h2>
        <p className="">
          Hear from our satisfied customers about their experiences with our products and services.
        </p>
      </div>

      <div className="flex flex-col md:flex-row w-full gap-8 md:gap-4 lg:gap-8">
        
        {/* Bloc du témoignage */}
        <div className="w-full md:w-1/3">
          <div className="border border-[var(--color-text)]/20 bg-[var(--color-card)] grid place-items-center rounded-xl p-6 lg:p-3 w-full transition-colors duration-300">
            <div className="">
              <Image
                width={500}
                height={500}
                src="/gaby/GILB.jpeg"
                alt="NJONG gilbert"
                className="w-32 h-32 object-cover rounded-full mx-auto mb-4"
              />
            </div>
            <div className="text-[var(--color-text)] font-black text-xl">
              <h1>NJONG gilbert</h1>
            </div>
            <div className="">
              <p className="text-sm text-[var(--color-text)]/70">Electrician</p>
            </div>
            <div className="w-44 h-44 flex justify-center items-center">
              <Image
                width={200}
                height={200}
                src="/gaby/quote.png"
                alt="Quote"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-center mt-4">
              <p className="text-lg italic text-[var(--color-text)]/80">{`"I was impressed with the quality and style of the clothes. The customer service was exceptional, and I can't wait to come back for my next order!"`}</p>
            </div>
          </div>
        </div>

        {/* Bloc de promotion */}
        <div className="w-full md:w-2/3 bg-[url(/gaby/gaby.png)] bg-cover rounded-2xl grid place-content-center place-items-center relative">
          <div className="absolute inset-0 bg-black/50 rounded-2xl"></div> 
          <div className="bg-white/70 dark:bg-black/70 backdrop-blur-sm min-w-[270px] sm:min-w-[300px] md:min-w-[500px] rounded-xl py-8 px-2 sm:px-8 grid place-content-center place-items-center gap-4 relative">
            <div className="bg-[var(--color-primary)] text-white p-2 rounded-md font-bold">
              25% discount on your first order
            </div>
            <div className="font-extrabold text-2xl text-[var(--color-text)]/90 text-center">
              <h2>New Arrivals are here starting at 5000fcfa</h2>
            </div>
            <div className="">
              <button className="p-2 bg-[var(--color-primary)] text-white text-md rounded-md hover:opacity-80 transition-opacity">
                Shop Now
              </button>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}