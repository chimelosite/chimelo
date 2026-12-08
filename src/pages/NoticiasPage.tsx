import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FileText, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const NoticiasPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState("associacoes");
  const [searchParams] = useSearchParams();

  // Trigger automatic scroll to section based on URL parameters or scroll to top
  useEffect(() => {
    const section = searchParams.get('section');
    if (section && ['associacoes', 'publicacoes', 'reconhecimentos'].includes(section)) {
      setTimeout(() => {
        scrollToSection(section);
      }, 100);
    } else {
      // If no section parameter, scroll to top
      window.scrollTo(0, 0);
    }
  }, [searchParams]);

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      setActiveSection(sectionId);
    }
  };

  // Handle scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['associacoes', 'publicacoes', 'reconhecimentos'];
      const scrollPosition = window.scrollY + 200;
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const {
            offsetTop,
            offsetHeight
          } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Publicações (coautoria dos profissionais do escritório)
  const publicacoes = [{
    id: 1,
    titulo: "Comentários à Lei de Recuperação de Empresas e Falência",
    imagem: "/destaques/comentarios-lei-recuperacao-falencia.png",
    link: "https://www.editorafoco.com.br/produto/comentarios-lei-recuperacao-empresas-falencia-2022"
  }, {
    id: 2,
    titulo: "Recuperação Judicial de Empresas: Temas Atuais",
    imagem: "/destaques/recuperacao-judicial-temas-atuais.png",
    link: "https://www2.oabrs.org.br/jornalDaOrdem/oab-rs-lanca-e-book-gratuito-sobre-temas-atuais-de-recuperacao-judicial-de-empresas/44618"
  }, {
    id: 3,
    titulo: "Mulheres da Insolvência #porElas",
    imagem: "/destaques/mulheres-da-insolvencia.png",
    link: "https://ibajud.org/"
  }, {
    id: 4,
    titulo: "Transformações no Direito de Insolvência",
    imagem: "/destaques/transformacoes-direito-insolvencia.png",
    link: "https://www.migalhas.com.br/quentes/346872/sorteio-da-obra-transformacoes-no-direito-de-insolvencia"
  }];

  // New associations data
  const associacoes = [{
    id: 1,
    nome: "CMR - Centro de Mulheres na Reestruturação Empresarial",
    link: "https://www.cmrempresarial.com/",
    imagem: "https://www.estevez.adv.br/admin/files/apoio/apoio13220121062024_1_.png"
  }, {
    id: 2,
    nome: "IBAJUD",
    link: "https://ibajud.org/",
    imagem: "https://www.estevez.adv.br/admin/files/apoio/apoio13201821062024_1_.png"
  }, {
    id: 3,
    nome: "TMA Brasil",
    link: "https://www.tmabrasil.org/",
    imagem: "https://www.estevez.adv.br/admin/files/apoio/apoio18512725052020_1_.jpg"
  }, {
    id: 4,
    nome: "OAB",
    link: "https://www2.oabrs.org.br/comissao?id=52",
    imagem: "https://www2.oabrs.org.br/_nuxt/img/logo.fc00f5f.png"
 }];

  return (
    <div className="flex flex-col min-h-screen destaques-page">
      <Header />
      
      {/* Floating Navigation Buttons */}
      <div className="fixed bottom-32 right-6 z-40 flex flex-col gap-3">
        <div className="group relative">
          <Button onClick={() => scrollToSection('associacoes')} className={`w-12 h-12 rounded-full shadow-lg transition-all ${activeSection === 'associacoes' ? 'bg-chimelo-black hover:bg-gray-800' : 'bg-white/90 hover:bg-white text-chimelo-black hover:text-chimelo-black'}`}>
            <Users className="h-5 w-5" />
          </Button>
          <div className="absolute right-14 top-1/2 transform -translate-y-1/2 bg-chimelo-black text-white px-3 py-1 rounded-md text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Associações
          </div>
        </div>
        
        <div className="group relative">
          <Button onClick={() => scrollToSection('publicacoes')} className={`w-12 h-12 rounded-full shadow-lg transition-all ${activeSection === 'publicacoes' ? 'bg-chimelo-black hover:bg-gray-800' : 'bg-white/90 hover:bg-white text-chimelo-black hover:text-chimelo-black'}`}>
            <FileText className="h-5 w-5" />
          </Button>
          <div className="absolute right-14 top-1/2 transform -translate-y-1/2 bg-chimelo-black text-white px-3 py-1 rounded-md text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Publicações
          </div>
        </div>
        
        <div className="group relative">
          <Button onClick={() => scrollToSection('reconhecimentos')} className={`w-12 h-12 rounded-full shadow-lg transition-all ${activeSection === 'reconhecimentos' ? 'bg-chimelo-black hover:bg-gray-800' : 'bg-white/90 hover:bg-white text-chimelo-black hover:text-chimelo-black'}`}>
            <Award className="h-5 w-5" />
          </Button>
          <div className="absolute right-14 top-1/2 transform -translate-y-1/2 bg-chimelo-black text-white px-3 py-1 rounded-md text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Reconhecimentos
          </div>
        </div>
      </div>
      
      {/* Hero Section with Extended Background */}
      <section className="relative bg-chimelo-black text-white min-h-screen">
        <div className="absolute inset-0 opacity-35 bg-cover bg-center" style={{
          backgroundImage: 'url("/lovable-uploads/27570706-51c0-4d07-a428-af2be4221322.png")',
          backgroundBlendMode: 'overlay'
        }} />
        
        <div className="relative">
          {/* Header Content with 4cm from top adjustment */}
          <div style={{
            marginTop: '150px'
          }} className="sm:py-16 md:py-20 lg:py-[55px] py-[68px]">
            
          </div>

          {/* Associações */}
          <section id="associacoes" className="chimelo-section">
            <div className="chimelo-container px-4">
              <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">Associações</h2>
                <p className="text-sm sm:text-base md:text-lg text-chimelo-silver mb-4 leading-relaxed text-justify sm:text-center">
                  A Chimelo Advogados Associados, por meio de seus profissionais, integra e participa ativamente de renomados institutos e organizações dedicados ao Direito Empresarial, à Recuperação Judicial, à Insolvência e à Gestão de Crises.
                </p>
                <p className="text-sm sm:text-base md:text-lg text-chimelo-silver mb-6 sm:mb-8 leading-relaxed text-justify sm:text-center">
                  Essa atuação institucional reforça o compromisso do escritório com a excelência técnica, o aprimoramento profissional contínuo e o intercâmbio de conhecimento, por meio da participação em congressos, seminários, fóruns especializados e debates sobre as principais tendências e desafios do setor.
                </p>
              </div>

              <div className="associacoes-grid grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-6xl mx-auto">
                {associacoes.map(associacao => (
                  <div key={associacao.id} className="associacao-card bg-white/95 backdrop-blur-sm rounded-xl p-4 lg:p-6 text-center transition-all duration-300 shadow-lg hover:shadow-xl hover:transform hover:-translate-y-2 hover:bg-white">
                    <a href={associacao.link} target="_blank" rel="noopener noreferrer" title={associacao.nome} className="block text-decoration-none">
                      <div className="associacao-logo h-16 lg:h-20 flex items-center justify-center mb-3 lg:mb-4">
                        <img src={associacao.imagem} alt={associacao.nome} className="max-w-full max-h-full object-contain filter grayscale-[20%] transition-all duration-300 hover:grayscale-0" loading="lazy" />
                      </div>
                      <div className="associacao-nome">
                        <h4 className="text-xs lg:text-sm font-semibold text-gray-800 leading-tight line-clamp-2">
                          {associacao.nome}
                        </h4>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Publicações */}
          <section id="publicacoes" className="chimelo-section">
            <div className="chimelo-container px-4">
              <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">Publicações</h2>
                <p className="text-sm sm:text-base md:text-lg text-chimelo-silver mb-6 sm:mb-8 leading-relaxed text-justify sm:text-center">
                  Nossos profissionais mantêm um compromisso permanente com o aprimoramento técnico e acadêmico, por meio da atuação junto a renomados institutos e entidades especializadas. Como reflexo desse compromisso, contribuíram recentemente, na qualidade de coautores, para relevantes publicações jurídicas na área do Direito Empresarial, reforçando a atuação do escritório na produção e disseminação do conhecimento jurídico.
                </p>
              </div>

              <div className="publicacoes-grid grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-6xl mx-auto">
                {publicacoes.map(publicacao => (
                  <div key={publicacao.id} className="publicacao-card flex flex-col bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden hover:bg-white/15 hover:transform hover:-translate-y-1 transition-all duration-300 shadow-lg">
                    <div className="publicacao-imagem overflow-hidden aspect-[3/4] bg-black/30">
                      <img src={publicacao.imagem} alt={publicacao.titulo} className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" loading="lazy" />
                    </div>
                    <div className="publicacao-conteudo p-3 sm:p-4 flex flex-col flex-1">
                      <h3 className="publicacao-titulo text-xs sm:text-sm font-bold mb-3 text-white leading-tight line-clamp-3 flex-1">
                        {publicacao.titulo}
                      </h3>
                      <a href={publicacao.link} target="_blank" rel="noopener noreferrer" className="btn-leia-mais inline-block w-full text-center bg-transparent border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white text-xs py-2 px-3 rounded transition-all duration-300 font-semibold no-underline">
                        Leia mais
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Reconhecimentos */}
          <section id="reconhecimentos" className="chimelo-section pb-16 sm:pb-20 lg:pb-24">
            <div className="chimelo-container px-4">
              <div className="max-w-5xl mx-auto text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">Reconhecimentos</h2>
              </div>

              <div className="max-w-5xl mx-auto bg-white/10 backdrop-blur-sm rounded-lg p-5 sm:p-8 lg:p-10">
                <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10">
                  <div className="lg:w-1/3 flex justify-center">
                    <img src="/destaques/analise-advocacia-500-2018.png" alt="Análise Advocacia 500 – Advogada mais admirada 2018" className="w-full max-w-[287px] rounded-md shadow-lg" loading="lazy" />
                  </div>
                  <div className="lg:w-2/3 space-y-4 text-sm sm:text-base text-chimelo-silver leading-relaxed text-justify">
                    <p>
                      Em 2018, nossa sócia e advogada Gabriele Chimelo foi reconhecida pela prestigiada publicação <em className="text-white">Análise Advocacia 500</em>, figurando entre os 100 advogados mais admirados do Brasil no setor bancário. A distinção evidencia sua excelência técnica, sólida trajetória profissional e reconhecimento no cenário jurídico nacional.
                    </p>
                    <p>
                      Ainda, a profissional reúne uma trajetória que combina advocacia empresarial, administração judicial, produção intelectual, docência e representatividade institucional. Sua experiência e seus reconhecimentos profissionais conferem destaque à sua atuação no segmento de reestruturação empresarial e insolvência no Sul do Brasil, com projeção nacional.
                    </p>
                    <p>
                      Por mais de uma década, a Dra. Gabriele exerceu a docência na ESPM-Sul, ministrando conteúdos especializados em Gestão de Crises Empresariais, Recuperação Judicial e Falência. Sua atuação acadêmica teve caráter pioneiro na disseminação do conhecimento em uma área do Direito Empresarial ainda pouco explorada pela comunidade jurídica à época, contribuindo para a formação de profissionais e a difusão dessas importantes disciplinas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default NoticiasPage;
