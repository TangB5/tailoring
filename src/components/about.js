import Image from "next/image";

export default function About() {
  return (
    <div className="bg-backgroundLight dark:bg-backgroundDark transition-colors 
                    px-4 sm:px-6 md:px-12 lg:px-20 xl:px-44 py-12 sm:py-16 md:py-20">
      <div id="about"></div>

      {/* Titre */}
      <div className="text-xl sm:text-2xl font-bold flex justify-center text-primary border-b-2 border-text/20 py-4 sm:py-6">
        ABOUT US
      </div>

      {/* Section About */}
      <section className="container mx-auto flex flex-col md:flex-row md:grid-cols-2 gap-y-12 md:gap-x-16 px-2 sm:px-6 py-10 sm:py-16">
        
      
        <div className="flex flex-col justify-center md:w-1/2">
          <span className="text-secondary font-ubuntu font-medium uppercase text-sm sm:text-base">
            How it all began
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mt-3 
                         text-textLight dark:text-textDark leading-snug">
            My dream is the transformation <br className="hidden sm:block" />
            of fashion and style
          </h2>
          <p className="mt-6 font-sans text-sm sm:text-base leading-relaxed 
                         text-text/70 dark:text-text">
            Gabriel & Sons is a passionate stylist and designer. His dream
            is to create unique clothing and accessories, combining modern elegance
            with African inspiration. His creations reflect his authenticity, expertise, and vision: 
            to promote African culture while offering universal design.
          </p>
        </div>

        {/* Colonne image + stats */}
        <div className="flex flex-col gap-6 md:w-1/2">
          {/* Image */}
          <div className="relative w-full h-64 sm:h-72 md:h-80 lg:h-96 rounded-2xl shadow-lg overflow-hidden">
            <Image
              src="/gaby/gaby.jpg"
              alt="Gabriel Couturier en atelier"
              fill
              className="object-cover w-full h-full rounded-2xl"
              priority
            />
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-background text-center shadow">
              <p className="text-xl sm:text-2xl font-bold text-primary">25+</p>
              <span className="text-xs sm:text-sm text-text/70">Years of experience</span>
            </div>
            <div className="p-4 rounded-xl bg-background text-center shadow">
              <p className="text-xl sm:text-2xl font-bold text-primary">50+</p>
              <span className="text-xs sm:text-sm text-text/70">Collections created</span>
            </div>
            <div className="p-4 rounded-xl bg-background text-center shadow">
              <p className="text-xl sm:text-2xl font-bold text-primary">200+</p>
              <span className="text-xs sm:text-sm text-text/70">Satisfied customers</span>
            </div>
            <div className="p-4 rounded-xl bg-background text-center shadow">
              <p className="text-xl sm:text-2xl font-bold text-primary">5K+</p>
              <span className="text-xs sm:text-sm text-text/70">Loyal subscribers</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}