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
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.16 }} variants={fadeUp} transition={{ delay }} className={className}>
      {children}
    </motion.div>
  );
}

function SectionKicker({ children }: { children: ReactNode }) {
  return <div className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#ff9d01]"><span className="h-px w-8 bg-[#ff9d01]" />{children}</div>;
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description?: string }) {
  return <Reveal className="max-w-3xl"><SectionKicker>{eyebrow}</SectionKicker><h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-[-0.06em] text-[#f7f5f0] md:text-6xl">{title}</h2>{description ? <p className="mt-6 max-w-2xl text-sm leading-7 text-[#a1a1aa] md:text-base">{description}</p> : null}</Reveal>;
}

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
    return () => { document.body.style.overflow = ''; };
  }, [selectedProject]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelectedProject(null); };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormError('');
    const form = new FormData(event.currentTarget);
    const values = { name: String(form.get('name') ?? '').trim(), contact: String(form.get('contact') ?? '').trim(), project_type: String(form.get('project_type') ?? '').trim(), message: String(form.get('message') ?? '').trim() };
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
          <a href="#inicio" className="group flex items-center gap-3" onClick={() => setMenuOpen(false)}><img src="/cabecalho.png" alt="VBeats Produções" className="h-9 w-auto object-contain brightness-0 invert md:h-10" /><span className="hidden h-6 w-px bg-white/20 sm:block" /><span className="hidden text-[9px] font-bold uppercase tracking-[0.24em] text-[#a1a1aa] sm:block">Audiovisual studio</span></a>
          <div className="hidden items-center gap-8 lg:flex">{[['Início', '#inicio'], ['Portfólio', '#portfolio'], ['Canais', '#canais'], ['Clientes', '#parceiros'], ['Serviços', '#servicos'], ['Trajetória', '#trajetoria'], ['Contato', '#contato']].map(([label, href]) => <a key={href} href={href} className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a1a1aa] transition-colors hover:text-[#ff9d01]">{label}</a>)}</div>
          <div className="flex items-center gap-3"><a href="#contato" className="hidden bg-[#ff9d01] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0a0a0a] transition-colors hover:bg-[#ffc15b] sm:block">Solicitar orçamento</a><button type="button" aria-label="Abrir menu" onClick={() => setMenuOpen((open) => !open)} className="p-2 text-[#f7f5f0] lg:hidden">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button></div>
        </nav>
        <AnimatePresence>{menuOpen ? <motion.div initial={{ opacity: 0, y: -8
