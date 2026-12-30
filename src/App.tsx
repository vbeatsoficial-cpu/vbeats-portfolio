import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Crosshair,
  Film,
  Headphones,
  Instagram,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MoveUpRight,
  Play,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent, type ReactNode, type SyntheticEvent } from 'react';
import { musicChannels, partners, projectCategories, projects, type Project, type ProjectCategory } from '@/data/projects';
import { supabase } from '@/lib/supabase';

const whatsappUrl = 'https://wa.me/5521966634608?text=Ol%C3%A1%20Vercino%2C%20quero%20falar%20sobre%20um%20projeto.';

function handleThumbnailError(event: SyntheticEvent<HTMLImageElement>, fallbackThumbnail: string) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = fallbackThumbnail;
}

function handleThumbnailLoad(event: SyntheticEvent<HTMLImageElement>, fallbackThumbnail: string) {
  if (event.currentTarget.naturalWidth === 120 && event.currentTarget.src !== fallbackThumbnail) {
    event.currentTarget.src = fallbackThumbnail;
  }
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
};

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      variants={fadeUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionKicker({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#ff9d01]">
      <span className="h-px w-8 bg-[#ff9d01]" />
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description?: string }) {
  return (
    <Reveal className="max-w-3xl">
      <SectionKicker>{eyebrow}</SectionKicker>
      <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-[-0.06em] text-[#f7f5f0] md:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-6 max-w-2xl text-sm leading-7 text-[#a1a1aa] md:text-base">{description}</p>
      ) : null}
    </Reveal>
  );
}

const navLinks = [
  ['Início', '#inicio'],
  ['Portfólio', '#portfolio'],
  ['Canais', '#canais'],
  ['Clientes', '#parceiros'],
  ['Serviços', '#servicos'],
  ['Trajetória', '#trajetoria'],
  ['Contato', '#contato'],
] as const;

const timelineItems = [
  ['2025 — Atual', 'Canal LouvAI', 'Fundador e Diretor Musical', 'Engenharia de áudio + IA Generativa', 'right'],
  ['2024 — Atual', 'Centro de Operações Rio', 'Operador de Drone', 'Monitoramento e conteúdo visual de alto impacto', 'left'],
  ['2023', 'MGE Studios', 'Editor Técnico de Áudio', 'Produções distribuídas na Netflix', 'right'],
  ['2022 — 2025', 'Libas Criações', 'Filmmaker, Editor e Pós-Produtor', 'Cinema e televisão', 'left'],
  [
    '2022 — Atual',
    'BM Filmes',
    'Diretor de Imagens, Videomaker, Operador de Drone',
    'Estúdios Globo Rio, Bienal do Livro, TIM, SporTV',
    'right',
  ],
  ['2020 - Atual',  'VBeats Produções', 'CEO, Produtor Musical, Gerenciamento de mídias, Editor de vídeo e Criativos', 'VBeats Oficial, LouvAI Oficial, Time do Alto', 'left'],
  ['2020 — Atual', 'G Pixels Audiovisual', 'Editor de Vídeo e Pós-Produtor de Áudio,Transmissões ao vivo e conteúdo de marca', 'Record Entretenimento, Band RJ, Arquidiocese do Rio e Univer Vídeo', 'right'],
  ['2019 — 2021', 'Prefeitura do Rio de Janeiro', 'Cinegrafista', 'Captação e cobertura audiovisual do chefe do executivo em tempo integral', 'left'],
] as const;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'Todos' | ProjectCategory>('Todos');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredProjects = activeFilter === 'Todos' ? projects : projects.filter((project) => project.category === activeFilter);
  const featuredProjects = activeFilter === 'Todos' ? projects.filter((project) => project.featured) : [];
  const regularProjects = activeFilter === 'Todos' ? projects.filter((project) => !project.featured) : filteredProjects;

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormError('');
    const form = new FormData(event.currentTarget);
    const values = {
      name: String(form.get('name') ?? '').trim(),
      contact: String(form.get('contact') ?? '').trim(),
      project_type: String(form.get('project_type') ?? '').trim(),
      message: String(form.get('message') ?? '').trim(),
    };
    if (values.name.length < 2 || values.contact.length < 5 || values.project_type.length < 2 || values.message.length < 10) {
      setFormError('Preencha todos os campos com um pouco mais de detalhe.');
      setIsSubmitting(false);
      return;
    }
    const { error } = await supabase.from('contact_messages').insert(values);
    if (error) {
      setFormError('Não foi possível enviar agora. Fale comigo diretamente pelo WhatsApp.');
      setIsSubmitting(false);
      return;
    }
    setSubmitted(true);
    setIsSubmitting(false);
    event.currentTarget.reset();
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#0a0a0a] text-[#f7f5f0]">
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-8 md:pt-6">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between border border-white/10 bg-[#0a0a0a]/65 px-4 py-3 backdrop-blur-xl md:px-6">
          <a href="#inicio" className="group flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <img src="/cabecalho.png" alt="VBeats Produções" className="h-9 w-auto object-contain brightness-0 invert md:h-10" />
            <span className="hidden h-6 w-px bg-white/20 sm:block" />
            <span className="hidden text-[9px] font-bold uppercase tracking-[0.24em] text-[#a1a1aa] sm:block">Audiovisual studio</span>
          </a>
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a1a1aa] transition-colors hover:text-[#ff9d01]">
                {label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href="#contato" className="hidden bg-[#ff9d01] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0a0a0a] transition-colors hover:bg-[#ffc15b] sm:block">
              Solicitar orçamento
            </a>
            <button type="button" aria-label="Abrir menu" onClick={() => setMenuOpen((open) => !open)} className="p-2 text-[#f7f5f0] lg:hidden">
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mx-auto mt-2 max-w-[1440px] border border-white/10 bg-[#141414]/95 p-4 backdrop-blur-xl lg:hidden"
            >
              {navLinks.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-white/10 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#f7f5f0] last:border-0"
                >
                  {label}
                </a>
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main>
        <section id="inicio" className="relative flex min-h-screen items-end overflow-hidden px-6 pb-16 pt-40 md:px-12 md:pb-24 lg:px-20">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/fundo-hero.png')" }} />
          <div className="hero-vignette absolute inset-0" />
          <div className="grid-lines absolute inset-0 opacity-30" />
          <div className="noise absolute inset-0 opacity-30" />
          <div className="relative z-10 mx-auto w-full max-w-[1440px]">
            <div className="max-w-5xl">
              <Reveal>
                <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#ff9d01]">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff9d01]" /> Rio de Janeiro, RJ
                  </span>
                  <span className="text-white/35">/</span>
                  <span className="text-white/65">Editor de vídeo · Áudio · Filmmaker</span>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="max-w-5xl font-display text-[clamp(3.2rem,8vw,8.5rem)] font-semibold uppercase leading-[0.84] tracking-[-0.08em] text-[#f7f5f0]">
                  Edição,<br />
                  <span className="text-[#ff9d01]">ritmo</span> e som<br />
                  em nível de cinema.
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                  <p className="max-w-xl text-sm leading-7 text-[#d4d4d8] md:text-base">
                    Mais de 5 anos transformando projetos audiovisuais de ponta a ponta — da captação e colorização ao sound design, finalização técnica e IA generativa.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="#portfolio"
                      className="group inline-flex items-center gap-4 bg-[#ff9d01] px-5 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0a0a0a] transition-transform hover:-translate-y-1"
                    >
                      Ver trabalhos <ArrowUpRight size={16} />
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-4 border border-white/50 bg-black/20 px-5 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-[#ff9d01] hover:text-[#ff9d01]"
                    >
                      Chamar no WhatsApp <MessageCircle size={16} />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="mt-16 flex items-center justify-between border-t border-white/20 pt-5 text-[9px] font-bold uppercase tracking-[0.25em] text-white/55 md:mt-24">
              <span>VBeats Produções / Vercino Vidal</span>
              <a href="#portfolio" className="hidden items-center gap-2 transition-colors hover:text-[#ff9d01] sm:flex">
                Scroll para explorar <ArrowDown size={14} />
              </a>
              <span>01 — 12</span>
            </div>
          </div>
        </section>

        <section id="parceiros" className="border-y border-white/10 bg-[#141414] px-6 py-24 md:px-12 md:py-28 lg:px-20">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="/ Clientes & parceiros"
                title={
                  <>
                    Projetos com<br />
                    <span className="text-[#ff9d01]">gente que faz.</span>
                  </>
                }
                description="Uma rede de clientes e parceiros que confia no olhar, na técnica e na entrega da VBeats Produções."
              />
                            <Reveal delay={0.1} className="w-full lg:max-w-2xl">
                <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3">
                  {[
                    { name: 'Prefeitura do Rio', logo: '/prefeitura.png' },
                    { name: 'Centro de Operações Rio', logo: '/cor.png' },
                    { name: 'Estúdios Globo', logo: '/globo.png' },
                    { name: 'BM Filmes', logo: '/bmfilmes.png' },
                    { name: 'CazéTV', logo: '/cazetv.png' },
                    { name: 'Seriella', logo: '/seriella.png' },
                    { name: 'Record TV', logo: '/recordtv.png' },
                    { name: 'Record Entretenimento', logo: '/recordentretenimento.png' },
                    { name: 'G Pixels Audiovisual', logo: '/gpixels.png' },
                    { name: 'Zarpow Mídia', logo: '/zarpow.png' },
                    { name: 'Capobianco Cirurgia Plástica', logo: '/capobianco.png' },
                    { name: 'MGE Studios', logo: '/mgestudios.png' },
                  ].map((partner) => (
                    <div
                      key={partner.name}
                      className="group flex min-h-[92px] items-center justify-center bg-[#141414] px-4 py-5 transition-colors hover:bg-[#ff9d01] md:px-5"
                    >
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="max-h-10 max-w-full object-contain opacity-75 transition-all duration-300 group-hover:opacity-100 group-hover:brightness-0"
                      />
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="portfolio" className="px-6 py-24 md:px-12 md:py-36 lg:px-20">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="01 / Trabalhos em destaque"
                title={
                  <>
                    Projetos que pedem<br />
                    <span className="text-[#ff9d01]">presença.</span>
                  </>
                }
                description="Uma seleção de trabalhos construídos com atenção ao quadro, ao ritmo e à experiência de quem assiste — em qualquer tela."
              />
              <Reveal delay={0.1} className="lg:pb-1">
                <div className="flex max-w-full flex-wrap gap-2 lg:max-w-[540px] lg:justify-end">
                  {projectCategories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveFilter(category)}
                      className={
                        activeFilter === category
                          ? 'border border-[#ff9d01] bg-[#ff9d01] px-3 py-2 text-[9px] font-bold uppercase tracking-[0.13em] text-[#0a0a0a]'
                          : 'border border-white/15 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.13em] text-[#a1a1aa] transition-all hover:border-white/45 hover:text-white'
                      }
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </Reveal>
            </div>

            {activeFilter === 'Todos' ? (
              <div className="mt-14 space-y-4">
                {featuredProjects.length > 0 ? (
                  <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <AnimatePresence mode="popLayout">
                      {featuredProjects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} onSelect={setSelectedProject} />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                ) : null}

                <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                  <AnimatePresence mode="popLayout">
                    {regularProjects.map((project, index) => (
                      <ProjectCard key={project.id} project={project} index={index} onSelect={setSelectedProject} compact />
                    ))}
                  </AnimatePresence>
                </motion.div>
              </div>
            ) : (
              <motion.div layout className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} onSelect={setSelectedProject} />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>

        <section id="canais" className="border-y border-white/10 bg-[#0a0a0a] px-6 py-24 md:px-12 md:py-32 lg:px-20">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="02 / Projetos musicais & canais"
                title={
                  <>
                    Som, imagem e<br />
                    <span className="text-[#ff9d01]">propósito.</span>
                  </>
                }
                description="Projetos musicais autorais que unem produção, narrativa visual e gestão de canais para criar comunidades em torno da música."
              />
              <Reveal delay={0.1}>
                <a
                  href="https://www.youtube.com/@LouvAIOfficial"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-4 border-b border-[#ff9d01] pb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:text-[#ff9d01]"
                >
                  Acessar LouvAI <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </Reveal>
            </div>
            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {musicChannels.map((channel, index) => (
                <Reveal key={channel.name} delay={index * 0.06}>
                  <article className="group flex h-full min-h-[290px] flex-col justify-between border border-white/15 bg-[#141414] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#ff9d01] md:p-8">
                    <div>
                      <div className="mb-12 flex items-center justify-between">
                        <span className="text-[10px] font-bold tracking-[0.2em] text-[#ff9d01]">0{index + 1}</span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">YouTube</span>
                      </div>
                      <h3 className="font-display text-3xl uppercase leading-[0.9] tracking-[-0.06em] text-white">{channel.name}</h3>
                      <p className="mt-4 text-sm leading-6 text-[#a1a1aa]">{channel.description}</p>
                    </div>
                    <div>
                      <p className="mb-5 border-t border-white/10 pt-4 text-xs leading-5 text-white/55">{channel.credits}</p>
                      <a
                        href={channel.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex items-center gap-3 bg-[#ff9d01] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0a0a0a] transition-colors hover:bg-[#ffc15b]"
                      >
                        Acessar canal <ArrowUpRight size={15} className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="servicos" className="border-y border-white/10 bg-[#f0ede7] px-6 py-24 text-[#0a0a0a] md:px-12 md:py-36 lg:px-20">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-col justify-between gap-12 lg:flex-row">
              <div className="max-w-xl">
                <Reveal>
                  <SectionKicker>03 / O que eu faço</SectionKicker>
                  <h2 className="font-display text-4xl font-semibold uppercase leading-[0.92] tracking-[-0.06em] md:text-6xl">
                    Do primeiro frame<br />
                    ao <span className="text-[#d97900]">último detalhe.</span>
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={0.12} className="max-w-md lg:pt-12">
                <p className="text-sm leading-7 text-[#52525b]">
                  Um olhar integrado para imagem e som. O mesmo cuidado na pré, na produção e na pós — para o projeto chegar mais longe sem perder sua identidade.
                </p>
              </Reveal>
            </div>
            <div className="mt-16 grid gap-px bg-[#0a0a0a]/15 sm:grid-cols-2 lg:grid-cols-4">
              <ServiceCard
                number="01"
                icon={<Crosshair size={25} strokeWidth={1.5} />}
                title="Captação"
                text="Fotografia, vídeo, som direto, gravação de foleys e imagens aéreas com drone."
                image="/captacao.jpg"
              />
              <ServiceCard
                number="02"
                icon={<Film size={25} strokeWidth={1.5} />}
                title="Edição"
                text="Edição de vídeo, colorização, edição de áudio, masterização, letterings, textos e finalização completa."
                image="/video-editing.jpeg"
              />
              <ServiceCard
                number="03"
                icon={<Headphones size={25} strokeWidth={1.5} />}
                title="Produção Musical"
                text="Gravação de voz, criação de instrumentais, mixagem, masterização e distribuição de músicas nas plataformas."
                image="/prodmus.jpeg"
              />
              <ServiceCard
                number="04"
                icon={<Sparkles size={25} strokeWidth={1.5} />}
                title="IA Generativa"
                text="Criação de histórias, personagens, músicas, roteiros, vídeos, clipes e muito mais."
                image="/iaia.png"
              />
            </div>
          </div>
        </section>

        <section id="trajetoria" className="px-6 py-24 md:px-12 md:py-36 lg:px-20">
          <div className="mx-auto max-w-[1440px]">
            <SectionHeading
              eyebrow="04 / Trajetória"
              title={
                <>
                  Experiência que<br />
                  <span className="text-[#ff9d01]">se move.</span>
                </>
              }
              description="Mais de cinco anos conectando direção, técnica e operação em projetos que foram vistos em cinema, TV, streaming e no digital."
            />
            <div className="relative mt-16 max-w-5xl">
              <div className="absolute bottom-0 left-[11px] top-0 w-px bg-white/15 md:left-1/2" />
              {timelineItems.map(([period, company, role, detail, side], index) => (
                <TimelineItem key={company} period={period} company={company} role={role} detail={detail} side={side} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#141414] px-6 py-16 md:px-12 lg:px-20">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#ff9d01]">Próximo projeto</p>
              <p className="mt-3 font-display text-2xl uppercase tracking-[-0.04em] text-white md:text-3xl">Tem uma história para finalizar?</p>
            </div>
            <a
              href="#contato"
              className="group inline-flex items-center gap-4 border-b border-[#ff9d01] pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:text-[#ff9d01]"
            >
              Vamos conversar <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
            </a>
          </div>
        </section>

        <section id="contato" className="bg-[#f0ede7] px-6 py-24 text-[#0a0a0a] md:px-12 md:py-36 lg:px-20">
          <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div>
              <Reveal>
                <SectionKicker>05 / Contato</SectionKicker>
                <h2 className="font-display text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.07em] md:text-7xl">
                  Vamos dar<br />
                  <span className="text-[#d97900]">forma</span> à ideia.
                </h2>
                <p className="mt-7 max-w-md text-sm leading-7 text-[#52525b]">
                  Conte um pouco sobre o seu projeto. Retorno com disponibilidade, formato de trabalho e próximos passos.
                </p>
              </Reveal>
              <Reveal delay={0.1} className="mt-12 space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin size={18} className="mt-0.5 text-[#d97900]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em]">Base</p>
                    <p className="mt-1 text-sm text-[#52525b]">
                      Rio de Janeiro, RJ<br />
                      Presencial e remoto
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MessageCircle size={18} className="mt-0.5 text-[#d97900]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em]">WhatsApp</p>
                    <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-1 block text-sm text-[#52525b] transition-colors hover:text-[#d97900]">
                      (21) 96663-4608
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail size={18} className="mt-0.5 text-[#d97900]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em]">E-mail</p>
                    <a href="mailto:vercino.vidal@gmail.com" className="mt-1 block text-sm text-[#52525b] transition-colors hover:text-[#d97900]">
                      vercino.vidal@gmail.com
                    </a>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.16} className="mt-10 flex gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-[#25d366] px-5 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#0a0a0a] transition-transform hover:-translate-y-1"
                >
                  <MessageCircle size={16} /> Falar no WhatsApp
                </a>
                <a
                  href="https://instagram.com/vbeats.oficial"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram VBeats"
                  className="border border-[#0a0a0a]/20 p-4 transition-colors hover:border-[#d97900] hover:text-[#d97900]"
                >
                  <Instagram size={17} />
                </a>
                <a
                  href="https://linktr.ee/vbeatsoficial"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Linktree VBeats"
                  className="border border-[#0a0a0a]/20 p-4 transition-colors hover:border-[#d97900] hover:text-[#d97900]"
                >
                  <MoveUpRight size={17} />
                </a>
              </Reveal>
            </div>
            <Reveal delay={0.12}>
              <div className="border-t-2 border-[#0a0a0a] pt-8">
                {submitted ? (
                  <div className="flex min-h-[430px] flex-col items-start justify-center">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center bg-[#ff9d01]">
                      <Check size={25} />
                    </div>
                    <h3 className="font-display text-4xl uppercase tracking-[-0.05em]">Mensagem recebida.</h3>
                    <p className="mt-4 max-w-md text-sm leading-7 text-[#52525b]">
                      Obrigado por escrever. Vou analisar os detalhes e entrar em contato em breve.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-8 border-b border-[#0a0a0a] pb-2 text-[10px] font-bold uppercase tracking-[0.18em]"
                    >
                      Enviar outra mensagem
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-7">
                    <div className="grid gap-7 md:grid-cols-2">
                      <Field label="Seu nome" name="name" placeholder="Como posso te chamar?" />
                      <Field label="E-mail ou WhatsApp" name="contact" placeholder="Onde te encontro?" />
                    </div>
                    <label className="block">
                      <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#52525b]">Tipo de projeto</span>
                      <select
                        name="project_type"
                        defaultValue=""
                        className="w-full appearance-none border-b border-[#0a0a0a]/25 bg-transparent py-3 text-sm outline-none transition-colors focus:border-[#d97900]"
                      >
                        <option value="" disabled>
                          Selecione uma opção
                        </option>
                        <option>Filme / Documentário</option>
                        <option>Publicidade / Videoclipe</option>
                        <option>Áudio / Sound Design</option>
                        <option>Streaming / TV</option>
                        <option>Drone / Ao vivo</option>
                        <option>Outro projeto</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#52525b]">Fale sobre a ideia</span>
                      <textarea
                        name="message"
                        rows={4}
                        placeholder="Qual é o projeto, prazo e o que você precisa?"
                        className="w-full resize-none border-b border-[#0a0a0a]/25 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#a1a1aa] focus:border-[#d97900]"
                      />
                    </label>
                    {formError ? <p className="text-xs text-red-700">{formError}</p> : null}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex items-center gap-5 bg-[#0a0a0a] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#d97900] disabled:cursor-wait disabled:opacity-70"
                    >
                      {isSubmitting ? 'Enviando...' : 'Enviar briefing'}{' '}
                      <Send size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#0a0a0a] px-6 py-8 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-5 border-t border-white/15 pt-6 text-[9px] font-bold uppercase tracking-[0.18em] text-white/45 sm:flex-row">
          <span>© 2026 VBeats Produções — Vercino Vidal</span>
          <span>Todos os direitos reservados.</span>
          <a href="#inicio" className="text-[#ff9d01] transition-colors hover:text-white">
            Voltar ao topo ↑
          </a>
        </div>
      </footer>

      <AnimatePresence>
        {selectedProject ? <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} /> : null}
      </AnimatePresence>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onSelect,
  compact = false,
}: {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
  compact?: boolean;
}) {
  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      onClick={() => onSelect(project)}
      className="project-card group relative text-left"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#141414]">
        <img
          src={project.thumbnail}
          alt={project.title}
          onError={(event) => handleThumbnailError(event, project.fallbackThumbnail)}
          onLoad={(event) => handleThumbnailLoad(event, project.fallbackThumbnail)}
          className="h-full w-full object-cover opacity-70 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-90 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/10 to-transparent" />
        <div
          className={
            'absolute left-5 top-5 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white/75' +
            (compact ? ' lg:left-3.5 lg:top-3.5 lg:text-[8px] lg:tracking-[0.14em]' : '')
          }
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff9d01]" /> {project.category}
        </div>
        <div
          className={
            'absolute bottom-5 left-5 right-5 flex items-end justify-between gap-5' +
            (compact ? ' lg:bottom-3.5 lg:left-3.5 lg:right-3.5 lg:gap-2.5' : '')
          }
        >
          <div className="min-w-0">
            <p className={'mb-2 text-[9px] uppercase tracking-[0.15em] text-white/55' + (compact ? ' lg:mb-1 lg:truncate lg:text-[8px]' : '')}>
              {project.client}
            </p>
            <h3
              className={
                'max-w-lg font-display text-2xl uppercase leading-[0.95] tracking-[-0.05em] text-white md:text-3xl' +
                (compact ? ' lg:text-lg lg:leading-[1.05]' : '')
              }
            >
              {project.title}
            </h3>
          </div>
          <span
            className={
              'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ff9d01] text-[#0a0a0a] transition-transform duration-300 group-hover:scale-110' +
              (compact ? ' lg:h-8 lg:w-8' : '')
            }
          >
            <Play size={compact ? 13 : 15} fill="currentColor" />
          </span>
        </div>
        <div className="absolute inset-0 border border-white/10 transition-colors group-hover:border-[#ff9d01]/80" />
      </div>
    </motion.button>
  );
}

function ServiceCard({
  number,
  icon,
  title,
  text,
  image,
}: {
  number: string;
  icon: ReactNode;
  title: string;
  text: string;
  image?: string;
}) {
  return (
    <Reveal className="h-full">
      <article className="group relative flex h-full min-h-[295px] flex-col justify-between overflow-hidden bg-[#f7f5f0] p-7 transition-colors hover:bg-[#ff9d01] md:p-8">
        {image ? (
          <img
            src={image}
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover grayscale opacity-30 transition-opacity duration-300 group-hover:opacity-0"
          />
        ) : null}
        <div className="relative z-10">
          <div className="mb-12 flex items-start justify-between">
            <span className="text-[10px] font-bold tracking-[0.18em] text-[#d97900] group-hover:text-[#0a0a0a]">{number}</span>
            <span className="text-[#d97900] transition-transform group-hover:rotate-12 group-hover:text-[#0a0a0a]">{icon}</span>
          </div>
          <h3 className="max-w-[190px] font-display text-2xl font-bold uppercase leading-[0.95] tracking-[-0.05em] text-[#0a0a0a]">{title}</h3>
        </div>
        <p className="relative z-10 mt-8 text-sm font-bold leading-6 text-[#18181b] transition-colors group-hover:text-[#0a0a0a]">{text}</p>
      </article>
    </Reveal>
  );
}

function TimelineItem({
  period,
  company,
  role,
  detail,
  side,
  index,
}: {
  period: string;
  company: string;
  role: string;
  detail: string;
  side: string;
  index: number;
}) {
  const isRight = side === 'right';
  const dotClass =
    'absolute left-0 top-1 z-10 h-6 w-6 rounded-full border-4 border-[#0a0a0a] bg-[#ff9d01] md:left-1/2 md:-translate-x-1/2 ' +
    (isRight ? 'md:order-2' : '');
  return (
    <Reveal delay={index * 0.04} className="relative mb-10 pl-9 last:mb-0 md:mb-12 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
      <div className={dotClass} />
      <div className={isRight ? 'md:col-start-2' : 'md:col-start-1 md:text-right'}>
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff9d01]">{period}</p>
        <h3 className="font-display text-2xl uppercase leading-none tracking-[-0.04em] text-[#f7f5f0]">{company}</h3>
        <p className="mt-3 text-sm font-semibold text-white/80">{role}</p>
        <p className="mt-2 text-sm leading-6 text-[#a1a1aa]">{detail}</p>
      </div>
    </Reveal>
  );
}

function Field({ label, name, placeholder }: { label: string; name: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#52525b]">{label}</span>
      <input
        name={name}
        required
        placeholder={placeholder}
        className="w-full border-b border-[#0a0a0a]/25 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#a1a1aa] focus:border-[#d97900]"
      />
    </label>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const mediaClass =
    'relative overflow-hidden bg-black ' +
    (project.format === '9:16' ? 'mx-auto aspect-[9/16] max-h-[64vh] max-w-[360px]' : 'aspect-video');
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/90 p-4 backdrop-blur-md"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.98 }}
        transition={{ duration: 0.35 }}
        className="relative max-h-[92vh] w-full max-w-5xl overflow-auto border border-white/15 bg-[#141414]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar projeto"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-[#0a0a0a]/80 text-white transition-colors hover:bg-[#ff9d01] hover:text-[#0a0a0a]"
        >
          <X size={18} />
        </button>
        <div className={mediaClass}>
          {project.embedUrl ? (
            <iframe src={project.embedUrl} title={project.title} className="h-full w-full" allow="autoplay; fullscreen" allowFullScreen />
          ) : (
            <>
              <img
                src={project.thumbnail}
                alt=""
                onError={(event) => handleThumbnailError(event, project.fallbackThumbnail)}
                onLoad={(event) => handleThumbnailLoad(event, project.fallbackThumbnail)}
                className="h-full w-full object-cover opacity-70"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/35">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ff9d01] text-[#0a0a0a]">
                  <Play size={22} fill="currentColor" />
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/75">Embed de vídeo pronto para inserir</span>
              </div>
            </>
          )}
        </div>
        <div className="grid gap-8 p-6 md:grid-cols-[1fr_auto] md:p-10">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff9d01]">
              {project.category} / {project.client}
            </p>
            <h2 className="max-w-2xl font-display text-3xl uppercase leading-[0.95] tracking-[-0.06em] text-white md:text-5xl">
              {project.title}
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#a1a1aa]">{project.description}</p>
          </div>
          <div className="flex gap-8 border-t border-white/15 pt-5 md:block md:min-w-[160px] md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <div>
              <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#a1a1aa]">
                <Clock3 size={13} /> Duração
              </p>
              <p className="mt-2 text-sm text-white">{project.duration}</p>
            </div>
            <div className="mt-5">
              <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#a1a1aa]">
                <Layers3 size={13} /> Formato
              </p>
              <p className="mt-2 text-sm text-white">{project.format}</p>
            </div>
          </div>
          <div className="border-t border-white/15 pt-5 md:col-span-2">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#a1a1aa]">Ficha técnica</p>
            <p className="mt-2 text-sm text-white">{project.credits}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default App;
