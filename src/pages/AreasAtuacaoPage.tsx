import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Home, Users, Briefcase, Search, Percent, RefreshCw, Handshake, FileMinus, Code, ArrowUp } from "lucide-react";

const AreasAtuacaoPage: React.FC = () => {
  
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  

  // Dados para os Produtos e Especialidades
  const especialidades = [{
    icon: <Home className="h-6 w-6 text-chimelo-black" />,
    title: "Imobiliário e Real Estate (Distressed & Special Situations)",
    description: "Gestão e estruturação de operações imobiliárias estratégicas, incluindo ativos em situação especial, reestruturação de empreendimentos e negociação de ativos distressed."
  }, {
    icon: <Users className="h-6 w-6 text-chimelo-black" />,
    title: "Trabalhista Coletivo",
    description: "Atuação em demandas trabalhistas de grande escala, negociações sindicais, ações coletivas e gestão estratégica de passivos trabalhistas."
  }, {
    icon: <Users className="h-6 w-6 text-chimelo-black" />,
    title: "Societário e Governança Corporativa",
    description: "Estruturação societária, planejamento de sucessão empresarial e implementação de boas práticas de governança corporativa para empresas de diversos portes."
  }, {
    icon: <Briefcase className="h-6 w-6 text-chimelo-black" />,
    title: "Fusões e Aquisições (M&A)",
    description: "Assessoria em processos de compra, venda, fusão ou incorporação de empresas, desde a negociação até o fechamento da operação."
  }, {
    icon: <Search className="h-6 w-6 text-chimelo-black" />,
    title: "Due Diligence e Auditoria Contábil",
    description: "Análise completa de riscos legais, financeiros e contábeis em operações societárias, aquisições, contratos e estrutura patrimonial."
  }, {
    icon: <Percent className="h-6 w-6 text-chimelo-black" />,
    title: "Inteligência Tributária",
    description: "Estratégias para otimização fiscal, revisão de carga tributária, compliance e aproveitamento de créditos tributários para maximização de resultados."
  }, {
    icon: <RefreshCw className="h-6 w-6 text-chimelo-black" />,
    title: "Reestruturação Empresarial, Insolvência e Recuperação Judicial",
    description: "Elaboração e condução de planos de reestruturação financeira e operacional, recuperação judicial e negociações com credores."
  }, {
    icon: <Handshake className="h-6 w-6 text-chimelo-black" />,
    title: "Recuperação Extrajudicial e Workout",
    description: "Mediação e negociação direta com credores para reestruturação de dívidas e passivos sem intervenção judicial, preservando a operação da empresa."
  }, {
    icon: <FileMinus className="h-6 w-6 text-chimelo-black" />,
    title: "Falência e Gestão de Passivos",
    description: "Atuação em processos falimentares, administração de ativos e gestão de passivos para redução de impactos e preservação de patrimônio."
  }, {
    icon: <Code className="h-6 w-6 text-chimelo-black" />,
    title: "Tecnologia e Serviços",
    description: "Manutenção de contratos públicos em recuperação e estruturação de joint ventures internacionais, com foco em eficiência e continuidade operacional."
  }];

  return (
    <div className="flex flex-col min-h-screen destaques-page">
      <Header />
      <main className="flex-grow">
        {/* Hero Section with structure matching SociosPage */}
        <section className="relative bg-chimelo-black text-white">
          <div 
            className="absolute inset-0 opacity-35 bg-cover bg-center" 
            style={{
              backgroundImage: 'url("/lovable-uploads/27570706-51c0-4d07-a428-af2be4221322.png")',
              backgroundBlendMode: 'overlay'
            }}
          />
          
          <div className="relative py-16 md:py-[29px]">
            <div className="chimelo-container">
              <div className="max-w-3xl mx-auto mb-12 text-center" style={{ marginTop: '15px' }}>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">Áreas de Atuação e Serviços</h1>
                <p className="text-lg text-chimelo-silver max-w-2xl mx-auto">
                  O escritório Chimelo Advogados e Associados oferece soluções jurídicas integradas nas mais diversas áreas do direito, sempre com foco nas necessidades específicas de cada cliente e na busca pelos melhores resultados.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Breadcrumb */}
        <div className="bg-gray-50 border-b border-gray-200 py-[11px]">
          <div className="chimelo-container">
            <nav className="flex text-sm">
              <Link to="/" className="text-chimelo-silver hover:text-chimelo-black">Home</Link>
              <span className="mx-2 text-chimelo-silver">/</span>
              <span className="text-chimelo-black font-medium">Áreas de Atuação e Serviços</span>
            </nav>
          </div>
        </div>
        
        {/* Área de Conteúdo Principal - Layout com duas colunas */}
        <section className="chimelo-section bg-gray-50">
          <div className="chimelo-container">
            {/* Produtos e Especialidades */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Produtos e Especialidades</h2>
              <p className="text-chimelo-silver mb-10 max-w-3xl">
                Conheça nossos serviços jurídicos especializados e soluções estratégicas para os mais diversos desafios empresariais.
              </p>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-4">
                {especialidades.map((especialidade, index) => (
                  <div key={index} className="bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value={`especialidade-${index}`} className="border-0">
                        <AccordionTrigger className="px-4 py-3 hover:no-underline">
                          <div className="flex items-center">
                            <div className="p-2 rounded-full bg-gray-50 mr-3">
                              {especialidade.icon}
                            </div>
                            <h3 className="text-base font-normal text-chimelo-black text-left">{especialidade.title}</h3>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4 pt-0">
                          <p className="text-chimelo-silver text-sm">{especialidade.description}</p>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        
      </main>
      <Footer />
      
      {/* Floating Navigation */}
      <div className="fixed bottom-8 right-8 z-10 flex flex-col gap-3">
        <button 
          onClick={scrollToTop} 
          className="p-3 bg-white text-chimelo-black rounded-full shadow-lg hover:bg-gray-100 transition-colors" 
          aria-label="Voltar ao topo"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default AreasAtuacaoPage;
