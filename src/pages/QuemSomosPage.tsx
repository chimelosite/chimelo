import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const textStyle = { fontSize: "16px" };

const proposito = [
  "Nosso propósito é oferecer soluções jurídicas estratégicas, ágeis e inovadoras, capazes de simplificar complexidades e gerar valor aos negócios de nossos clientes.",
  "Com uma visão multidisciplinar e profundo conhecimento do ambiente empresarial, atuamos na condução de situações especiais e operações de alta complexidade, abrangendo fusões e aquisições (M&A), recuperações judiciais e extrajudiciais, operações estruturadas, questões societárias, estratégias trabalhistas, projetos imobiliários e demandas tributárias.",
  "Mais do que oferecer soluções jurídicas, buscamos compreender a essência de cada negócio, antecipar riscos, identificar oportunidades e construir estratégias que contribuam para a segurança jurídica, a sustentabilidade e a perenidade das empresas.",
  "Nosso compromisso é transformar desafios complexos em oportunidades de crescimento, recuperação e geração de valor, aliando excelência técnica, inteligência estratégica e visão de mercado.",
];

const missao = [
  "Exercer uma advocacia empresarial de excelência, pautada pela solidez técnica, inteligência estratégica e inovação, proporcionando segurança jurídica e soluções eficientes para os desafios do ambiente corporativo.",
  "Nossa missão é atuar como parceiro estratégico de empresas, empresários e investidores, contribuindo para a proteção de ativos, a mitigação de riscos, o fortalecimento da governança corporativa, a superação de crises e a preservação da atividade econômica.",
  "Por meio de uma atuação especializada e multidisciplinar, integramos conhecimento jurídico, visão de mercado e gestão empresarial, desenvolvendo soluções consistentes e alinhadas aos objetivos estratégicos de nossos clientes.",
  "Orientamos nossa atuação pelos mais elevados padrões de ética, integridade, responsabilidade e excelência profissional, construindo relações institucionais sólidas, transparentes e duradouras.",
  "Temos como missão contribuir para a sustentabilidade e a perenidade das organizações, fortalecendo a segurança das relações empresariais e promovendo um ambiente de negócios mais sólido, competitivo e juridicamente seguro.",
];

const visao = [
  "Consolidar a Chimelo Advogados & Associados como referência nacional em Direito Empresarial, reconhecida pela excelência técnica, inteligência estratégica, inovação e capacidade de desenvolver soluções jurídicas em ambientes de elevada complexidade.",
  "Almejamos ocupar uma posição de destaque no cenário jurídico e empresarial brasileiro, especialmente nas áreas de insolvência, reestruturação empresarial, governança corporativa e operações estratégicas, contribuindo para a evolução das práticas jurídicas e o fortalecimento do ambiente de negócios.",
  "Buscamos ampliar continuamente nossa representatividade institucional, consolidar relacionamentos estratégicos e promover uma cultura de excelência, desenvolvimento profissional e aprimoramento permanente do conhecimento.",
  "Nossa visão de futuro está fundamentada na construção de uma marca jurídica sólida, respeitada e reconhecida pela credibilidade, integridade e capacidade de compreender os desafios e antecipar as necessidades do mercado.",
  "Ser reconhecida como uma banca jurídica de referência nacional, capaz de conectar o Direito à estratégia empresarial, impulsionando negócios, preservando valor e contribuindo para o crescimento sustentável e a perenidade das organizações.",
];

const valores = [
  {
    titulo: "Excelência Técnica e Expertise",
    texto: "Valorizamos a especialização, o conhecimento aprofundado e o aperfeiçoamento contínuo de nossos profissionais, assegurando uma atuação jurídica fundamentada, criteriosa e de elevado padrão técnico.",
  },
  {
    titulo: "Ética, Integridade e Transparência",
    texto: "Conduzimos nossas atividades com responsabilidade, independência profissional, respeito às normas e absoluta observância dos princípios éticos que regem a advocacia, fortalecendo a credibilidade de nossas relações.",
  },
  {
    titulo: "Inteligência Estratégica e Visão Multidisciplinar",
    texto: "Integramos conhecimento jurídico, financeiro, contábil e de gestão empresarial para compreender cenários complexos, antecipar riscos, identificar oportunidades e desenvolver soluções alinhadas à realidade dos negócios.",
  },
  {
    titulo: "Inovação e Adaptabilidade",
    texto: "Incentivamos a evolução permanente de nossas práticas, incorporando novas metodologias, tecnologias e estratégias jurídicas que acompanhem as transformações do mercado e do ambiente regulatório.",
  },
  {
    titulo: "Compromisso com o Cliente",
    texto: "Construímos relações pautadas pela confiança, proximidade e compreensão das necessidades de cada organização, oferecendo soluções personalizadas e alinhadas aos seus objetivos estratégicos.",
  },
  {
    titulo: "Agilidade e Eficiência",
    texto: "Reconhecemos o tempo como um fator determinante no ambiente empresarial, especialmente em situações de crise, priorizando a objetividade, a assertividade e a eficiência na condução das demandas jurídicas.",
  },
  {
    titulo: "Governança e Responsabilidade Institucional",
    texto: "Acreditamos que a governança corporativa, a integridade das relações empresariais e a responsabilidade na tomada de decisões são pilares essenciais para a solidez das organizações e o fortalecimento do ambiente de negócios.",
  },
  {
    titulo: "Sustentabilidade e Geração de Valor",
    texto: "Orientamos nossa atuação para a preservação da atividade econômica, a proteção de ativos, a continuidade dos negócios e a construção de soluções que promovam o crescimento sustentável e a perenidade das empresas.",
  },
  {
    titulo: "Desenvolvimento Contínuo e Compartilhamento do Conhecimento",
    texto: "Investimos permanentemente na formação de nossos profissionais, na produção intelectual e no intercâmbio de experiências com instituições e agentes do mercado, contribuindo para o aprimoramento da advocacia empresarial.",
  },
  {
    titulo: "Credibilidade e Comprometimento",
    texto: "Cultivamos uma cultura institucional fundamentada na responsabilidade, na consistência de nossas entregas e no respeito aos compromissos assumidos, consolidando relações profissionais sólidas e duradouras.",
  },
];

const Paragrafos: React.FC<{ itens: string[] }> = ({ itens }) => (
  <div className="space-y-4">
    {itens.map((texto, i) => (
      <p key={i} className="text-chimelo-gray leading-relaxed" style={textStyle}>
        {texto}
      </p>
    ))}
  </div>
);

const QuemSomosPage: React.FC = () => {
  return <div className="flex flex-col min-h-screen quem-somos-page">
      <Header />
      <main className="flex-grow">
        <section className="chimelo-section bg-chimelo-lightgray">
          <div className="chimelo-container bg-chimelo-lightgray">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Coluna da Esquerda - O ESCRITÓRIO */}
              <div className="py-[50px] lg:py-[100px]">
                <h1 className="text-3xl md:text-4xl font-bold mb-8 text-chimelo-black py-[24px]">
                  O ESCRITÓRIO
                </h1>
                <div className="space-y-6 text-chimelo-gray leading-relaxed" style={textStyle}>
                  <p>
                    A <strong>Chimelo Advogados & Associados</strong> é uma banca jurídica constituída em 2025, que reúne profissionais com mais de duas décadas de experiência em Direito Empresarial e Insolvência, com participação em relevantes casos de repercussão regional e nacional.
                  </p>
                  <p>
                    Sob a liderança da advogada <strong>Gabriele Chimelo</strong>, Sócia-Fundadora e Diretora Institucional, reconhecida nacionalmente por sua destacada atuação na área de reestruturação de empresas, o escritório concentra sua expertise em Recuperação Judicial, Falência, Distressed, Assets, Fusões e Aquisições (M&A), Governança Corporativa, regimes regulatórios e operações jurídicas de alta complexidade.
                  </p>
                  <p>
                    Com uma abordagem estratégica e multidisciplinar, a banca integra conhecimentos jurídicos, contábeis, financeiros e de gestão empresarial, proporcionando soluções estruturadas e personalizadas para empresas em diferentes estágios de crise. Sua atuação compreende, ainda, a elaboração de pareceres técnicos, diagnósticos jurídico-gerenciais e estratégias de reestruturação, com foco na preservação da atividade econômica, na recuperação da viabilidade empresarial e na sustentabilidade dos negócios.
                  </p>
                  <p>
                    O escritório também possui relevante atuação em conselhos de governança corporativa, especialmente em cenários de crise empresarial, reconhecendo essas estruturas como instrumentos fundamentais para o aprimoramento dos processos decisórios, o fortalecimento da gestão e a reconstrução da confiança entre os stakeholders.
                  </p>
                  <p>
                    Com presença consolidada nos estados do Rio Grande do Sul, Santa Catarina, Paraná, São Paulo e Mato Grosso, a Chimelo Advogados & Associados integra importantes entidades de referência no segmento da insolvência e da reestruturação empresarial, entre elas o <strong>TMA Brasil</strong> (Turnaround Management Association), o <strong>IBAJUD</strong> (Instituto Brasileiro de Insolvência) e o <strong>IDRE</strong> (Instituto de Direito da Reestruturação Empresarial).
                  </p>
                  <p>
                    O escritório também se dedica à disseminação do conhecimento e ao desenvolvimento do ambiente de negócios, promovendo e conduzindo eventos técnicos direcionados a investidores institucionais, Fundos de Investimento em Direitos Creditórios (FIDCs), Securitizadoras e diferentes segmentos da economia, fomentando o diálogo qualificado entre os agentes do mercado.
                  </p>
                  <p>
                    Além de liderar a sociedade de advogados, <strong>Gabriele Chimelo</strong> possui expressiva representatividade institucional no cenário nacional da insolvência empresarial. Em 2024 foi Diretora do <strong>Instituto Brasileiro de Insolvência (IBAJUD)</strong> e uma das fundadoras do <strong>Centro de Mulheres na Reestruturação Empresarial (CMR)</strong>, além de fundadora e Vice-Presidente da <strong>Comissão de Falências e Recuperações Judiciais da OAB/RS</strong> em 2012.
                  </p>
                  <p>
                    Sua trajetória é marcada pela participação ativa no desenvolvimento e aprimoramento das práticas jurídicas e institucionais relacionadas à insolvência, à governança corporativa e à reestruturação empresarial, contribuindo para a evolução do setor no Brasil.
                  </p>
                  <p>
                    A <strong>Chimelo Advogados & Associados</strong> consolida seu posicionamento na advocacia empresarial especializada, pautando sua atuação pela excelência técnica, visão estratégica, segurança jurídica e compromisso com a construção de soluções sustentáveis para os desafios do ambiente corporativo.
                  </p>
                </div>
              </div>

              {/* Coluna da Direita - Propósito, Missão, Visão e Valores */}
              <div className="lg:py-[100px] py-[8px]">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold text-chimelo-black mb-4 my-0 py-0">NOSSO PROPÓSITO</h2>
                    <Paragrafos itens={proposito} />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-chimelo-black mb-4">NOSSA MISSÃO</h2>
                    <Paragrafos itens={missao} />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-chimelo-black mb-4">NOSSA VISÃO</h2>
                    <Paragrafos itens={visao} />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-chimelo-black mb-4">NOSSOS VALORES</h2>
                    <div className="space-y-4">
                      <p className="text-chimelo-gray leading-relaxed" style={textStyle}>
                        Nossos valores refletem a identidade institucional da Chimelo Advogados & Associados e constituem os princípios fundamentais que orientam nossa atuação profissional, nossas relações institucionais e a construção de soluções jurídicas para o ambiente empresarial.
                      </p>
                      {valores.map(({ titulo, texto }) => (
                        <p key={titulo} className="text-chimelo-gray leading-relaxed" style={textStyle}>
                          <strong>{titulo}:</strong> {texto}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
};
export default QuemSomosPage;
