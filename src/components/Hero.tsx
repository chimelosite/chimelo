import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
const Hero: React.FC = () => {
  return <section className="relative bg-chimelo-black text-white overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-cover bg-center" style={{
      backgroundImage: 'url("https://i.imgur.com/1FQHSz1.jpeg")',
      backgroundBlendMode: 'overlay'
    }} />
      
      <div className="relative chimelo-container md:py-36 lg:py-44 flex flex-col items-start py-[136px] mx-0 my-0">
        <div className="max-w-3xl mt-8 md:mt-10 py-0 my-[52px]">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 my-0 px-0 mx-0 py-0">
Recuperação Judicial e Reestruturação Empresarial</h1>
          <p className="text-xl text-chimelo-silver mb-8 max-w-2xl">Assessoria jurídica em insolvência empresarial, renegociação de passivos e gestão de crises, com profissionais que reúnem mais de 20 anos de experiência.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="chimelo-btn chimelo-btn-primary">
              <Link to="/areas-de-atuacao">
                Conheça nossos serviços <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
              <a href="https://wa.me/555132761950" target="_blank" rel="noopener noreferrer">
                Entre em contato
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;