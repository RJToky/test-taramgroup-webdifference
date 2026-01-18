import Image from "next/image";
import React from "react";
import { FaCalendarAlt, FaArrowDown } from "react-icons/fa";
import logoBulle from "../assets/2_Logo_Bulle.png";
import ptitClick from "../assets/3_Un_Ptit_Click.png";

const Badge = () => {
  return (
    <div className="relative group max-w-full mb-12">
      <div className="absolute -inset-1 bg-primary/50 rounded-full blur-xl opacity-75"></div>
      <div className="relative flex items-center gap-3 md:gap-5 bg-white px-5 md:px-10 py-3 md:py-5 rounded-full text-background">
        <Image
          src={logoBulle}
          alt="logoBulle"
          className="md:w-12 w-8"
          priority
        />
        <span className="font-bold tracking-tight text-base md:text-2xl truncate block">
          CRÉER UN SITE WEB{" "}
          <span className="underline decoration-2 underline-offset-4">
            VRAIMENT
          </span>{" "}
          UNIQUE
        </span>
      </div>
    </div>
  );
};

const Title = () => {
  return (
    <h1 className="max-w-4xl text-center text-4xl md:text-6xl lg:text-7xl font-semibold leading-none tracking-tight mb-8">
      Votre <span className="text-primary">site</span> doit{" "}
      <span className="text-primary">donner envie</span> de{" "}
      <span className="text-primary">rester</span>, pas de{" "}
      <span className="text-primary line-through decoration-background decoration-[5px]">
        revenir en arrière.
      </span>
    </h1>
  );
};

const HeroSection = () => {
  return (
    <section className="relative font-sans min-h-screen bg-background text-white flex flex-col items-center justify-center px-6 py-20 font-sans">
      <Badge />

      <Title />

      {/* Sous-titre */}
      <p className="max-w-2xl text-center text-white/80 text-lg md:text-xl mb-12 leading-relaxed">
        Design moderne, SEO solide, Suivi complet :{" "}
        <br className="hidden md:block" />
        on construit un site qui retient vos visiteurs et vous apporte des
        résultats.
      </p>

      {/* Boutons d'action */}
      <div className="flex flex-col md:row items-center gap-6 relative">
        <div className="flex flex-wrap justify-center gap-4">
          {/* Bouton Principal avec flèche manuscrite */}
          <div className="relative group md:w-auto w-full">
            <button className="btn-wd w-full bg-primary hover:bg-[#3d8b69] transition-colors text-black font-bold">
              <FaCalendarAlt className="text-xl" />
              Prendre RDV
            </button>
            {/* Petit texte "Un p'tit click ?" */}
            <div className="absolute -left-14 -bottom-16 hidden md:block">
              <Image src={ptitClick} alt="ptitClick" />
            </div>
          </div>

          {/* Bouton Secondaire */}
          <button className="btn-wd md:w-auto w-full border border-primary text-primary bg-transparent hover:bg-white/5 transition-colors">
            Découvrir nos projets
            <FaArrowDown className="text-xl" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
