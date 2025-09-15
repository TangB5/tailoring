// components/ContactUsSection.jsx

import { Playfair_Display, Roboto, Ubuntu } from 'next/font/google';
import Image from 'next/image';

const playfair = Playfair_Display({ subsets: ['latin'], weight: '700' });
const roboto = Roboto({ subsets: ['latin'], weight: ['400', '700'] });
const ubuntu = Ubuntu({ subsets: ['latin'], weight: '500' });

const ContactUsSection = () => {
  return (
    <section
      className="py-12 sm:py-16 md:py-24 transition-colors duration-300 
                 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-44 
                 bg-[var(--color-background)] text-[var(--color-text)]"
      id="contact"
    >
      {/* Titre */}
      <div className="text-xl sm:text-2xl font-bold flex justify-center text-primary border-b-2 border-text/20 py-4 sm:py-6 mb-8 sm:mb-10">
        CONTACT US
      </div>

      <div className="container mx-auto max-w-7xl">
        <div className="bg-[var(--color-card)]/40 p-6 sm:p-8 md:p-10 lg:p-16 rounded-xl shadow-2xl overflow-hidden">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Colonne gauche */}
            <div className="lg:w-1/2 flex flex-col gap-10">
              {/* Image */}
              <div className="relative w-full h-64 sm:h-72 md:h-80 lg:h-96 rounded-lg overflow-hidden 
                              bg-gradient-to-br from-blue-100 to-purple-200 dark:from-gray-700 dark:to-gray-900">
                <Image
                  src="/gabriel-contact.jpg"
                  alt="Gabriel Couturier Styliste Modéliste"
                  fill
                  className="object-cover rounded-lg"
                  priority
                />
              </div>

              {/* Infos contact */}
              <div className="p-4 sm:p-6 rounded-lg border border-text/20
                              bg-[var(--color-background)] text-[var(--color-text)]">
                <div className="space-y-6 text-sm sm:text-base">
                  <div className="flex items-start sm:items-center">
                    <i className="pi pi-envelope text-xl sm:text-2xl text-[var(--color-tertiary)] mr-3 sm:mr-4"></i>
                    <div>
                      <h3 className={`${ubuntu.className} text-lg sm:text-xl font-medium`}>Email</h3>
                      <p className={`${roboto.className}`}>contact@gabrielcouturier.com</p>
                    </div>
                  </div>

                  <div className="flex items-start sm:items-center">
                    <i className="pi pi-phone text-xl sm:text-2xl text-[var(--color-tertiary)] mr-3 sm:mr-4"></i>
                    <div>
                      <h3 className={`${ubuntu.className} text-lg sm:text-xl font-medium`}>Téléphone</h3>
                      <p className={`${roboto.className}`}>+237 6 77 34 56 78</p>
                    </div>
                  </div>

                  <div className="flex items-start sm:items-center">
                    <i className="pi pi-map-marker text-xl sm:text-2xl text-[var(--color-tertiary)] mr-3 sm:mr-4"></i>
                    <div>
                      <h3 className={`${ubuntu.className} text-lg sm:text-xl font-medium`}>Bureau</h3>
                      <p className={`${roboto.className}`}>
                        123 Rue de la Création, école Les Marseillais, Bonamoussadi, Douala
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Colonne droite (formulaire) */}
            <div className="lg:w-1/2 p-4 sm:p-6 md:p-8 rounded-lg shadow-lg 
                            bg-[var(--color-card)] text-[var(--color-text)]">
              <h2
                className={`${playfair.className} text-2xl sm:text-3xl md:text-4xl mb-3 text-[var(--color-secondary)]`}
              >
                Restons en contact
              </h2>
              <p className={`${roboto.className} text-base sm:text-lg mb-6 sm:mb-8`}>
                Notre équipe est impatiente d&rsquo;avoir de vos nouvelles.
              </p>

              <form className="space-y-5 sm:space-y-6">
                <div>
                  <label
                    htmlFor="firstName"
                    className={`${roboto.className} block text-sm font-medium`}
                  >
                    Prénom
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="Votre prénom"
                    className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3
                               focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)]
                               bg-[var(--color-background)] text-[var(--color-text)]
                               dark:border-gray-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="emailForm"
                    className={`${roboto.className} block text-sm font-medium`}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="emailForm"
                    name="emailForm"
                    placeholder="vous@votresociete.com"
                    className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3
                               focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)]
                               bg-[var(--color-background)] text-[var(--color-text)]
                               dark:border-gray-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className={`${roboto.className} block text-sm font-medium`}
                  >
                    Numéro de téléphone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+33 6 00 00 00 00"
                    className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3
                               focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)]
                               bg-[var(--color-background)] text-[var(--color-text)]
                               dark:border-gray-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className={`${roboto.className} block text-sm font-medium`}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Laissez-nous un message..."
                    className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3
                               focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)]
                               bg-[var(--color-background)] text-[var(--color-text)]
                               dark:border-gray-700"
                  />
                </div>

                <div className="flex items-start sm:items-center">
                  <input
                    type="checkbox"
                    id="privacy"
                    name="privacy"
                    className="h-4 w-4 text-[var(--color-primary)] focus:ring-[var(--color-primary)] border-gray-300 rounded"
                  />
                  <label
                    htmlFor="privacy"
                    className={`${roboto.className} ml-2 block text-sm`}
                  >
                    J&rsquo;accepte la{" "}
                    <a
                      href="#"
                      className="text-[var(--color-tertiary)] hover:underline"
                    >
                      politique de confidentialité
                    </a>
                    .
                  </label>
                </div>

                <div>
                  <button
                    type="submit"
                    className={`${ubuntu.className} w-full py-3 px-6 rounded-md font-medium text-lg
                               bg-[var(--color-primary)] text-white
                               hover:bg-red-700 transition duration-300`}
                  >
                    Envoyer le message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUsSection;
