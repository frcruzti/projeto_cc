const MARCA = "Patinhas Felizes";
const WHATSAPP_URL = "https://wa.me/5511999999999?text=Oi!%20Quero%20agendar%20um%20hor%C3%A1rio";

const servicos = [
  {
    icone: "🛁",
    titulo: "Banho e tosa",
    descricao: "Banho com produtos suaves e tosa na medida certa para o seu pet.",
  },
  {
    icone: "🩺",
    titulo: "Veterinário",
    descricao: "Consultas, vacinas e check-ups com profissionais de confiança.",
  },
  {
    icone: "🏠",
    titulo: "Hotelzinho",
    descricao: "Hospedagem com monitoramento e muito carinho enquanto você viaja.",
  },
  {
    icone: "🦴",
    titulo: "Loja",
    descricao: "Ração, brinquedos e acessórios das melhores marcas.",
  },
];

const diferenciais = [
  {
    icone: "❤️",
    titulo: "Atendimento com carinho",
    descricao: "Cada pet é tratado como parte da família.",
  },
  {
    icone: "🧼",
    titulo: "Ambiente limpo e seguro",
    descricao: "Espaços higienizados a cada atendimento.",
  },
  {
    icone: "⏰",
    titulo: "Horário estendido",
    descricao: "Atendemos de segunda a sábado, com plantão aos domingos.",
  },
];

const depoimentos = [
  {
    nome: "Mariana S.",
    pet: "Tutora da Mel, golden retriever",
    texto: "A Mel sai do banho cheirosa e feliz. Equipe super atenciosa!",
  },
  {
    nome: "Rafael T.",
    pet: "Tutor do Thor, vira-lata",
    texto: "Deixei o Thor no hotelzinho durante a viagem e voltou tranquilo. Recomendo muito.",
  },
  {
    nome: "Camila O.",
    pet: "Tutora do Nino, gato",
    texto: "Consulta rápida, explicação clara e muito cuidado com o meu gatinho.",
  },
];

const botaoPrimario =
  "inline-flex h-12 items-center justify-center rounded-full bg-orange-500 px-6 font-semibold text-white transition-colors hover:bg-orange-600";
const botaoSecundario =
  "inline-flex h-12 items-center justify-center rounded-full border border-orange-500 px-6 font-semibold text-orange-600 transition-colors hover:bg-orange-50 dark:text-orange-400 dark:hover:bg-white/5";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-black/90">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#inicio" className="text-xl font-bold text-orange-600 dark:text-orange-400">
            {MARCA}
          </a>
          <ul className="hidden gap-6 text-sm font-medium sm:flex">
            <li>
              <a href="#servicos" className="hover:text-orange-600">Serviços</a>
            </li>
            <li>
              <a href="#sobre" className="hover:text-orange-600">Sobre</a>
            </li>
            <li>
              <a href="#contato" className="hover:text-orange-600">Contato</a>
            </li>
          </ul>
          <a href={WHATSAPP_URL} className={`${botaoPrimario} h-10 px-4 text-sm`}>
            Agendar
          </a>
        </nav>
      </header>

      <main className="flex-1">
        <section
          id="inicio"
          className="bg-gradient-to-b from-orange-100 to-zinc-50 px-4 py-20 dark:from-orange-950/40 dark:to-black sm:px-6 sm:py-28"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
            <span className="text-6xl" aria-hidden="true">🐾</span>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Seu pet merece o melhor cuidado
            </h1>
            <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
              Banho, tosa, consultas e hospedagem com uma equipe que ama animais
              tanto quanto você.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={WHATSAPP_URL} className={botaoPrimario}>
                Agendar banho e tosa
              </a>
              <a href="#servicos" className={botaoSecundario}>
                Conhecer serviços
              </a>
            </div>
          </div>
        </section>

        <section id="servicos" className="px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-3xl font-bold">Nossos serviços</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {servicos.map((servico) => (
                <article
                  key={servico.titulo}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <span className="text-4xl" aria-hidden="true">{servico.icone}</span>
                  <h3 className="mt-4 text-lg font-semibold">{servico.titulo}</h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {servico.descricao}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="sobre"
          className="bg-white px-4 py-16 dark:bg-zinc-950 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-3xl font-bold">Por que nos escolher</h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {diferenciais.map((item) => (
                <div key={item.titulo} className="text-center">
                  <span className="text-4xl" aria-hidden="true">{item.icone}</span>
                  <h3 className="mt-3 text-lg font-semibold">{item.titulo}</h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {item.descricao}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-3xl font-bold">O que dizem os tutores</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {depoimentos.map((depoimento) => (
                <figure
                  key={depoimento.nome}
                  className="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-950"
                >
                  <blockquote className="text-zinc-700 dark:text-zinc-300">
                    &ldquo;{depoimento.texto}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold">{depoimento.nome}</span>
                    <span className="block text-zinc-500">{depoimento.pet}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contato"
          className="bg-orange-500 px-4 py-16 text-center text-white sm:px-6 sm:py-20"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
            <h2 className="text-3xl font-bold">Vamos cuidar do seu pet?</h2>
            <p className="text-orange-50">
              Rua das Flores, 123 · Jardim Primavera, São Paulo/SP
            </p>
            <p className="text-orange-50">
              Seg a Sáb, 8h às 19h · Dom, 9h às 13h · (11) 99999-9999
            </p>
            <a
              href={WHATSAPP_URL}
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 font-semibold text-orange-600 transition-colors hover:bg-orange-50"
            >
              Chamar no WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 px-4 py-6 text-center text-sm text-zinc-500 dark:border-zinc-800">
        © 2026 {MARCA}. Todos os direitos reservados.
      </footer>
    </div>
  );
}
