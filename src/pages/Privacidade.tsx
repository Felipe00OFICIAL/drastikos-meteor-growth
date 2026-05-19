import { useEffect } from "react";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Privacidade = () => {
  useEffect(() => {
    document.title = "Política de Privacidade | Drastikos";
    const desc = "Política de Privacidade da Drastikos. Saiba como tratamos e protegemos seus dados pessoais conforme a LGPD.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", desc);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", "https://lp.drastikos.com.br/privacidade");
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO title="Política de Privacidade | Drastikos" description="Política de privacidade da Drastikos: como coletamos, tratamos e protegemos seus dados em conformidade com a LGPD." path="/privacidade" />
      <Header />

      <main className="pt-24 pb-16">
        <article className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <header className="mb-10">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground font-display mb-4">
              Política de Privacidade da Drastikos
            </h1>
            <p className="text-foreground/75 text-sm">Última revisão: 2025</p>
          </header>

          <div className="space-y-6 text-foreground/80 leading-relaxed text-base">
            <p>
              Bem-vindo à Drastikos, inscrita no CNPJ 62.322.124/0001-40, com sede na Av. Brig. Luís Antônio, 2367 - São Paulo, SP. Nosso compromisso é com a integridade e a segurança dos dados pessoais dos nossos usuários e clientes. Esta Política de Privacidade aplica-se a todas as interações digitais realizadas em nosso site <a href="https://www.drastikos.com.br/" className="text-accent hover:underline">https://www.drastikos.com.br/</a>, serviços associados, aplicativos móveis e outras plataformas digitais sob nosso controle.
            </p>

            <p>
              Ao acessar e utilizar nossas plataformas, você reconhece e concorda com as práticas descritas nesta política. Nós tratamos a proteção de seus dados pessoais com a máxima seriedade e nos comprometemos a processá-los de forma responsável, transparente e segura.
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-display pt-6">Definições</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>“Dados Pessoais” são informações que identificam ou podem identificar uma pessoa natural.</li>
              <li>“Dados Pessoais Sensíveis” são informações que revelam características pessoais íntimas, como origem racial, convicções religiosas, opiniões políticas, dados genéticos ou biométricos.</li>
              <li>“Tratamento de Dados Pessoais” abrange qualquer operação com Dados Pessoais, como coleta, registro, armazenamento, uso, compartilhamento ou destruição.</li>
              <li>“Leis de Proteção de Dados” são todas as leis que regulamentam o Tratamento de Dados Pessoais, incluindo a LGPD (Lei Geral de Proteção de Dados Pessoais, Lei nº 13.709/18).</li>
            </ul>

            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-display pt-6">Dados Coletados e Motivos da Coleta</h2>
            <p>Nós coletamos e processamos os seguintes tipos de dados pessoais:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-foreground">Informações Fornecidas por Você:</strong> Isso inclui, mas não se limita a, nome, sobrenome, endereço de e-mail, endereço físico, informações de pagamento e quaisquer outras informações que você optar por fornecer ao criar uma conta, fazer uma compra ou interagir com nossos serviços de atendimento ao cliente.</li>
              <li><strong className="text-foreground">Informações Coletadas Automaticamente:</strong> Quando você visita nosso site, coletamos automaticamente informações sobre seu dispositivo e sua interação com nosso site. Isso pode incluir dados como seu endereço IP, tipo de navegador, detalhes do dispositivo, fuso horário, páginas visitadas, produtos visualizados, sites ou termos de busca que o direcionaram ao nosso site, e informações sobre como você interage com nosso site.</li>
            </ul>

            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-display pt-6">Uso de Cookies e Tecnologias de Rastreamento</h2>
            <p>
              A Drastikos utiliza cookies, que são pequenos arquivos de texto armazenados no seu dispositivo, e outras tecnologias de rastreamento para melhorar a experiência do usuário em nosso site <a href="https://www.drastikos.com.br/" className="text-accent hover:underline">https://www.drastikos.com.br/</a>, entender como nossos serviços são utilizados e otimizar nossas estratégias de marketing.
            </p>

            <h3 className="text-xl font-bold text-foreground font-display pt-2">Tipos de Cookies Utilizados:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-foreground">Cookies Essenciais:</strong> Essenciais para o funcionamento do site, permitindo que você navegue e use suas funcionalidades. Sem esses cookies, serviços como carrinho de compras e processamento de pagamento não podem ser fornecidos.</li>
              <li><strong className="text-foreground">Cookies de Desempenho e Analíticos:</strong> Coletam informações sobre como os visitantes usam o nosso site, quais páginas são visitadas com mais frequência e se eles recebem mensagens de erro. Esses cookies são usados apenas para melhorar o desempenho e a experiência do usuário no site.</li>
              <li><strong className="text-foreground">Cookies de Funcionalidade:</strong> Permitem que o site lembre de escolhas que você faz (como seu nome de usuário, idioma ou a região em que você está) e forneça recursos aprimorados e mais pessoais.</li>
              <li><strong className="text-foreground">Cookies de Publicidade e Redes Sociais:</strong> Usados para oferecer anúncios mais relevantes para você e seus interesses. Eles também são usados para limitar o número de vezes que você vê um anúncio, bem como ajudar a medir a eficácia das campanhas publicitárias.</li>
            </ul>

            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-display pt-6">Finalidades do Processamento de Dados</h2>
            <p>Os dados coletados são utilizados para:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Proporcionar, operar e melhorar nossos serviços e ofertas;</li>
              <li>Processar suas transações e enviar notificações relacionadas a suas compras;</li>
              <li>Personalizar sua experiência de usuário e recomendar conteúdo ou produtos que possam ser do seu interesse;</li>
              <li>Comunicar informações importantes, ofertas e promoções, conforme sua preferência de comunicação;</li>
              <li>Realizar análises internas para desenvolver e aprimorar nossos serviços;</li>
              <li>Cumprir obrigações legais e regulatórias aplicáveis.</li>
            </ul>

            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-display pt-6">Compartilhamento e Transferência de Dados Pessoais</h2>
            <p>Nós podemos compartilhar seus dados pessoais com terceiros nas seguintes circunstâncias:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Com fornecedores de serviços e parceiros que nos auxiliam nas operações de negócio, desde que estes atuem em conformidade com nossas diretrizes de proteção de dados e com a legislação aplicável;</li>
              <li>Para cumprir com obrigações legais, responder a processos judiciais, ou proteger nossos direitos e propriedades, bem como a segurança de nossos clientes e do público;</li>
              <li>Em caso de reestruturação corporativa, venda, fusão ou outra transferência de ativos, garantindo que a entidade receptora concorde em respeitar a privacidade de seus dados de acordo com uma política equivalente à nossa.</li>
            </ul>

            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-display pt-6">Links para outros sites e redes sociais</h2>
            <p>
              Nossa plataforma pode incluir links para sites externos de parceiros, anunciantes e fornecedores. Clicar nesses links implica que você será direcionado para fora do nosso site, entrando em domínios que seguem suas próprias políticas de privacidade, pelas quais não somos responsáveis.
            </p>
            <p>
              Recomendamos a leitura atenta dessas políticas antes de fornecer qualquer dado pessoal. Da mesma forma, não assumimos responsabilidade pelas práticas de privacidade de terceiros como Facebook, Apple, Google e Microsoft. Aconselhamos você a se informar sobre as políticas de privacidade dessas entidades ao utilizar seus serviços ou aplicativos.
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-display pt-6">Direitos dos Titulares dos Dados</h2>
            <p>Você possui diversos direitos em relação aos seus dados pessoais, incluindo:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>O direito de acesso, retificação ou exclusão de seus dados pessoais sob nossa posse;</li>
              <li>O direito de limitar ou se opor ao nosso processamento de seus dados;</li>
              <li>O direito à portabilidade de dados;</li>
              <li>O direito de retirar seu consentimento a qualquer momento, quando o processamento for baseado em consentimento.</li>
            </ul>
            <p>
              Para exercer esses direitos, entre em contato conosco através de <a href="mailto:contato@drastikos.com.br" className="text-accent hover:underline">contato@drastikos.com.br</a>.
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-display pt-6">Segurança dos Dados</h2>
            <p>
              Implementamos medidas de segurança técnica e organizacional para proteger seus dados pessoais contra acesso não autorizado, alteração, divulgação ou destruição. No entanto, é importante notar que nenhum sistema é completamente seguro. Nos comprometemos a notificar você e qualquer autoridade aplicável de quaisquer brechas de segurança de acordo com a legislação vigente.
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-display pt-6">Alterações na Política de Privacidade</h2>
            <p>
              Nossa Política de Privacidade pode ser atualizada periodicamente. A versão mais atual será sempre publicada em nosso site, indicando a data da última revisão. Encorajamos você a revisar regularmente nossa política para estar sempre informado sobre como estamos protegendo seus dados.
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-display pt-6">Contato</h2>
            <p>
              Se tiver dúvidas ou preocupações sobre nossa Política de Privacidade ou práticas de dados, por favor, não hesite em nos contatar em <a href="mailto:contato@drastikos.com.br" className="text-accent hover:underline">contato@drastikos.com.br</a>. Estamos comprometidos em resolver quaisquer questões relacionadas à privacidade de nossos usuários e clientes.
            </p>

            <div className="mt-12 bg-background/80 backdrop-blur-sm rounded-2xl p-5 md:p-6 border border-border max-w-xl mx-auto text-center">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">🔒</span>
              </div>
              <h2 className="text-lg md:text-xl font-bold text-foreground mb-2 font-display">Compromisso com a Privacidade e Ética</h2>
              <p className="text-xs text-foreground/70 leading-relaxed max-w-md mx-auto">
                Na Drastikos, todos os dados coletados em nossas campanhas e sites são tratados sob os mais rigorosos padrões da <span className="text-accent font-medium">LGPD (Lei 13.709/2018)</span>. Garantimos a segurança das informações de seus clientes e a conformidade ética junto aos conselhos de classe <span className="text-accent font-medium">(OAB, CRM, CRO)</span>.
              </p>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default Privacidade;
