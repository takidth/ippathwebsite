import { motion } from 'framer-motion'
import {
  Network, ArrowRight, CheckCircle2,
  Shield, Lock, FileCheck,
  MessageSquare, Users, Briefcase, UserCheck,
} from 'lucide-react'

import { Navbar1 } from '@/components/ui/navbar-1'
import { Feature108 } from '@/components/ui/feature108'
import { LogoCloud } from '@/components/ui/logo-cloud-2'
import { TestimonialsColumn } from '@/components/ui/testimonials-columns'
import { WorldMap } from '@/components/ui/world-map'
import { FaqsSection } from '@/components/ui/faqs-1'
import { Contact2 } from '@/components/ui/contact-2'

// ─── Design tokens ──────────────────────────────────────────────────────────
// Padding:   py-24 px-6   |  Container: max-w-6xl mx-auto
// Eyebrow:   text-xs font-semibold tracking-widest uppercase text-blue-400 block mb-3
// h2:        text-3xl md:text-4xl font-bold text-white tracking-tight mb-4
// Body:      text-slate-400  |  Border: border-white/[0.06]  |  Card: bg-white/[0.03]
// Dark bg:   #070c18  |  Root bg: #0a0f1e

// ─── Data ─────────────────────────────────────────────────────────────────────

const STATS = [
  { value: '9',     label: "Domaines d'expertise" },
  { value: '< 48h', label: 'Premier profil présenté' },
  { value: '100%',  label: 'Consultants seniors' },
]

const TECHS = [
  { imgSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',                                          label: 'Azure',          cat: 'Cloud' },
  { imgSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',             label: 'AWS',            cat: 'Cloud' },
  { imgSrc: 'https://cdn.simpleicons.org/googlecloud/60a5fa',                                                                        label: 'GCP',            cat: 'Cloud' },
  { imgSrc: 'https://cdn.simpleicons.org/kubernetes/60a5fa',                                                                         label: 'Kubernetes',     cat: 'Orchestration' },
  { imgSrc: 'https://cdn.simpleicons.org/docker/60a5fa',                                                                             label: 'Docker',         cat: 'Conteneurisation' },
  { imgSrc: 'https://cdn.simpleicons.org/terraform/60a5fa',                                                                          label: 'Terraform',      cat: 'IaC' },
  { imgSrc: 'https://cdn.simpleicons.org/gitlab/60a5fa',                                                                             label: 'GitLab CI',      cat: 'CI/CD' },
  { imgSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg',                                       label: 'Jenkins',        cat: 'CI/CD' },
  { imgSrc: 'https://cdn.simpleicons.org/githubactions/60a5fa',                                                                      label: 'GitHub Actions', cat: 'CI/CD' },
  { imgSrc: 'https://cdn.simpleicons.org/ansible/60a5fa',                                                                            label: 'Ansible',        cat: 'Automation' },
  { imgSrc: 'https://cdn.simpleicons.org/prometheus/60a5fa',                                                                         label: 'Prometheus',     cat: 'Monitoring' },
  { imgSrc: 'https://cdn.simpleicons.org/postgresql/60a5fa',                                                                         label: 'PostgreSQL',     cat: 'Données' },
  { imgSrc: 'https://cdn.simpleicons.org/mongodb/60a5fa',                                                                            label: 'MongoDB',        cat: 'Données' },
  { imgSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',                                           label: 'React',          cat: 'Dev' },
  { imgSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',                                         label: 'Node.js',        cat: 'Dev' },
  { imgSrc: 'https://cdn.simpleicons.org/linux/60a5fa',                                                                              label: 'Linux',          cat: 'OS' },
]

const PROFILES = [
  { title: 'Ingénieur DevOps',       description: 'Automatisation des pipelines de livraison, déploiements continus et culture DevOps.',       skills: ['GitLab CI', 'Jenkins', 'Ansible'] },
  { title: 'Architecte Cloud',       description: "Conception d'architectures cloud-native scalables sur AWS, Azure et GCP.",                   skills: ['AWS', 'Azure', 'Terraform'] },
  { title: 'DBA',                    description: 'Administration, optimisation et haute disponibilité des bases de données.',                   skills: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  { title: 'Ingénieur Systèmes',     description: 'Administration Linux, virtualisation et gestion des systèmes de production.',                skills: ['Linux', 'VMware', 'KVM'] },
  { title: 'Expert Monitoring',      description: 'Observabilité, alerting et tableaux de bord de supervision en temps réel.',                  skills: ['Prometheus', 'Grafana', 'ELK'] },
  { title: 'Ingénieur Infrastructure', description: "Conception et exploitation d'infrastructures on-premise, cloud et hybrides.",              skills: ['Kubernetes', 'Nginx', 'HAProxy'] },
  { title: 'Développeur',            description: 'Développement backend, APIs RESTful et intégrations techniques robustes.',                   skills: ['Python', 'Node.js', 'Go'] },
  { title: 'AMOA',                   description: "Assistance à maîtrise d'ouvrage, expression des besoins et recette fonctionnelle.",          skills: ['Agile', 'JIRA', 'Confluence'] },
  { title: 'Chef de Projets IT',     description: 'Pilotage de projets, gestion des risques et coordination des équipes techniques.',           skills: ['Scrum', 'PMO', 'MS Project'] },
]

// ── Étape 5 : avatars remplacés par initiales + couleur ──────────────────────
const testimonials = [
  { text: "IPPath a transformé notre infrastructure cloud. Leur approche DevOps rigoureuse a réduit nos temps de déploiement de 70%.",         initials: 'TB', color: 'bg-blue-700',   name: 'Thomas Bernier',  role: 'CTO, FinTech Paris' },
  { text: "Une équipe à l'écoute et ultra-compétente. Le MCO mis en place par IPPath nous a permis d'atteindre 99.9% de disponibilité.",        initials: 'SM', color: 'bg-indigo-600', name: 'Sophie Marchand', role: 'DSI, Groupe Retail' },
  { text: "La migration vers Kubernetes orchestrée par IPPath s'est déroulée sans interruption de service. Impressionnant.",                    initials: 'KB', color: 'bg-blue-800',   name: 'Karim Benali',    role: 'Directeur Technique, SaaS' },
  { text: "IPPath nous a accompagnés dans notre stratégie cloud multi-région. Leur expertise AWS/Terraform est remarquable.",                   initials: 'CF', color: 'bg-slate-600',  name: 'Claire Fontaine', role: 'VP Engineering' },
  { text: "Grâce à IPPath, nos pipelines CI/CD sont désormais entièrement automatisés. Le gain de productivité est considérable.",             initials: 'AL', color: 'bg-blue-600',   name: 'Antoine Leroy',   role: 'Lead DevOps' },
  { text: "Le cabinet est réactif, professionnel et toujours force de proposition. Je recommande vivement IPPath.",                            initials: 'IM', color: 'bg-indigo-700', name: 'Isabelle Moreau', role: 'COO, Startup IoT' },
  { text: "Audit d'architecture complet, feuille de route claire et exécution sans faille. IPPath est un partenaire de confiance.",            initials: 'PD', color: 'bg-blue-700',   name: 'Pierre Dumont',   role: 'CEO, Scale-up B2B' },
  { text: "IPPath a sécurisé et modernisé notre stack en 3 mois. Leur pragmatisme et leur expertise font la différence.",                      initials: 'NR', color: 'bg-slate-700',  name: 'Nadia Rousseau',  role: 'Product Director' },
  { text: "Une équipe qui comprend vraiment les enjeux business derrière les choix techniques. Rare et précieux.",                             initials: 'MP', color: 'bg-blue-800',   name: 'Marc Petit',      role: 'Founder, LegalTech' },
]

const firstColumn  = testimonials.slice(0, 3)
const secondColumn = testimonials.slice(3, 6)
const thirdColumn  = testimonials.slice(6, 9)

// ─── Process steps (étape 6) ─────────────────────────────────────────────────

const PROCESS_STEPS = [
  {
    step: '01',
    icon: MessageSquare,
    title: 'Vous décrivez votre besoin IT',
    description: "Envoyez-nous votre cahier des charges ou décrivez simplement le profil recherché : stack, niveau d'expérience, disponibilité, durée de mission.",
  },
  {
    step: '02',
    icon: Users,
    title: 'On sélectionne les meilleurs profils sous 48h',
    description: "Notre équipe identifie et présélectionne les consultants les plus adaptés à votre contexte. Vous recevez les CV et disponibilités sous 48h.",
  },
  {
    step: '03',
    icon: Briefcase,
    title: 'La mission démarre',
    description: "Après validation du profil, le contrat est signé et le consultant est opérationnel. Suivi de mission assuré tout au long de l'engagement.",
  },
]

// ─── Shared ───────────────────────────────────────────────────────────────────

function SectionEyebrow({ children }) {
  return (
    <span className="text-xs font-semibold tracking-widest uppercase text-blue-400 block mb-3">
      {children}
    </span>
  )
}

// ─── Hero Terminal ────────────────────────────────────────────────────────────

const TERMINAL_LINES = [
  { type: 'cmd',     text: '$ ippath match --role devops --urgency 48h' },
  { type: 'info',    text: '  → Analyse du besoin en cours...' },
  { type: 'success', text: '  ✓ 3 profils sélectionnés' },
  { type: 'blank',   text: '' },
  { type: 'cmd',     text: '$ ippath list profiles' },
  { type: 'profile', text: '  Jean M.    · Ingénieur DevOps    · Senior · Disponible' },
  { type: 'profile', text: '  Sarah C.   · Architecte Cloud    · Senior · Disponible' },
  { type: 'profile', text: '  Alex R.    · Expert Kubernetes   · Senior · Disponible' },
  { type: 'blank',   text: '' },
  { type: 'cmd',     text: '$ ippath start-mission --client acme-corp' },
  { type: 'info',    text: '  → Contrat en cours de signature...' },
  { type: 'success', text: '  ✓ Mission démarrée — J+1' },
]

function MockTerminal() {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#0d1117] overflow-hidden shadow-2xl">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
        <span className="ml-3 text-[11px] text-slate-500 font-mono">ippath-cli · bash</span>
      </div>
      <div className="p-5 font-mono text-[12px] space-y-1.5">
        {TERMINAL_LINES.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 + i * 0.12, duration: 0.25 }}
            className={
              line.type === 'cmd'     ? 'text-slate-200' :
              line.type === 'success' ? 'text-emerald-400' :
              line.type === 'info'    ? 'text-blue-400' :
              line.type === 'profile' ? 'text-slate-400' :
              'text-transparent select-none'
            }
          >
            {line.text || '\u00A0'}
          </motion.div>
        ))}
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity, delay: 2.5 }}
          className="inline-block w-2 h-3.5 bg-blue-400 align-middle ml-0.5"
        />
      </div>
    </div>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden px-6 pt-24 pb-16"
      style={{ background: 'linear-gradient(180deg,#0a0f1e 0%,#0d1627 100%)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-8 border border-blue-500/30 bg-blue-500/10 text-blue-300">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Premier profil sous 48h · Paris &amp; Europe
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-white leading-[1.12] tracking-tight mb-6">
              Accélérez vos projets IT<br />
              <span className="text-blue-400">avec des experts</span><br />
              qualifiés
            </h1>

            <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
              IPPATH sélectionne et vous présente des consultants IT opérationnels en moins de 48h — DevOps, Cloud, Systèmes, Infrastructure et bien plus.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-semibold text-sm bg-blue-600 hover:bg-blue-500 transition-colors"
              >
                Recevoir des profils <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#expertise"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-slate-300 hover:text-white border border-white/[0.12] hover:border-white/20 transition-colors"
              >
                Découvrir nos services
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/[0.06]">
              {STATS.map(({ value, label }) => (
                <div key={label}>
                  <div className="text-2xl font-bold text-white mb-1">{value}</div>
                  <div className="text-xs text-slate-500 leading-snug">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <MockTerminal />
          </motion.div>

        </div>
      </div>
    </section>
  )
}

// ─── Process (étape 6) ────────────────────────────────────────────────────────

function ProcessSection() {
  return (
    <section className="py-24 px-6" style={{ background: '#070c18' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <SectionEyebrow>Comment ça marche</SectionEyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
            Un consultant IT opérationnel en 3 étapes
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            De votre besoin au démarrage de la mission — un processus simple, rapide et sans friction.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PROCESS_STEPS.map(({ step, icon: Icon, title, description }, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="flex flex-col gap-4 p-6 rounded-2xl border border-white/[0.06] bg-white/[0.03]"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-blue-500/15">
                  <Icon className="w-5 h-5 text-blue-400" />
                </div>
                <span className="text-2xl font-bold text-white/10">{step}</span>
              </div>
              <h3 className="text-white font-semibold text-base leading-snug">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Tech Stack ───────────────────────────────────────────────────────────────

function Tech() {
  return (
    <section id="tech" className="py-24 px-6 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <SectionEyebrow>Stack Technique</SectionEyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
            Technologies maîtrisées
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Un stack moderne et éprouvé, sélectionné pour sa robustesse et son adoption en production.
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {TECHS.map(({ imgSrc, label, cat }) => (
            <div
              key={label}
              className="group flex flex-col items-center gap-3 p-4 rounded-xl border border-white/[0.06] bg-white/[0.03] hover:border-blue-500/30 hover:bg-white/[0.05] transition-all duration-200 cursor-default"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-500/10 group-hover:bg-blue-500/15 transition-colors">
                <img src={imgSrc} alt={label} className="w-6 h-6 object-contain" />
              </div>
              <div className="text-center">
                <div className="text-white text-xs font-medium">{label}</div>
                <div className="text-[10px] mt-0.5 text-slate-500">{cat}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Profiles ─────────────────────────────────────────────────────────────────

function ProfilesSection() {
  return (
    <section id="profiles" className="py-24 px-6 scroll-mt-24" style={{ background: '#070c18' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <SectionEyebrow>Nos Profils</SectionEyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
            Des experts pour chaque besoin
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            9 domaines d&apos;expertise technique et fonctionnelle pour couvrir l&apos;intégralité de vos projets IT.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROFILES.map(({ title, description, skills }) => (
            <div
              key={title}
              className="group p-6 rounded-2xl border border-white/[0.06] bg-white/[0.03] hover:border-blue-500/20 hover:bg-white/[0.05] transition-all duration-200"
            >
              <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{description}</p>
              <div className="flex flex-wrap gap-1.5">
                {skills.map(skill => (
                  <span
                    key={skill}
                    className="text-[10px] px-2 py-0.5 rounded-full border border-blue-500/20 text-blue-400 bg-blue-500/5"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Partners / Logo Cloud ────────────────────────────────────────────────────

function Partners() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <SectionEyebrow>Écosystème</SectionEyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
            Technologies &amp; plateformes
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Les outils et plateformes que nous intégrons et opérons au quotidien en production.
          </p>
        </div>
        <LogoCloud />
      </div>
    </section>
  )
}

// ─── Conformité (étape 3) ─────────────────────────────────────────────────────

const COMPLIANCE_BADGES = [
  { label: 'Confidentialité des données',   icon: Lock },
  { label: 'Conformité RGPD',               icon: FileCheck },
  { label: 'NDA systématique',              icon: Shield },
  { label: 'Sélection rigoureuse',          icon: CheckCircle2 },
]

function ComplianceSection() {
  return (
    <section className="py-24 px-6" style={{ background: '#070c18' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <SectionEyebrow>Confiance &amp; Engagement</SectionEyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
              Des garanties concrètes<br />à chaque collaboration.
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              Travailler avec IPPath, c&apos;est s&apos;appuyer sur un partenaire sérieux : vos informations restent confidentielles, vos consultants sont vérifiés, et chaque engagement est formalisé contractuellement.
            </p>
            <ul className="space-y-3">
              {[
                'Confidentialité des données garantie à tous les stades',
                'Conformité RGPD dans nos processus de traitement',
                'Contrats NDA signés systématiquement',
                'Processus de sélection rigoureux : tests techniques et vérification de références',
              ].map(item => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-8">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/[0.06]">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-blue-500/15">
                <Shield className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm">Nos engagements</div>
                <div className="text-xs text-slate-500">Valables sur chaque mission IPPath</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {COMPLIANCE_BADGES.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]"
                >
                  <Icon className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-white leading-snug">{label}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-5 leading-relaxed">
              Chaque consultant présenté a été évalué techniquement et ses références vérifiées avant toute mise en relation.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

// ─── Testimonials (étape 5 — sans avatars randomuser) ─────────────────────────

function Testimonials() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <SectionEyebrow>Témoignages</SectionEyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
            Ce que disent nos clients
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Retours d&apos;expérience de nos partenaires et clients.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] max-h-[680px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  )
}

// ─── About ────────────────────────────────────────────────────────────────────

function About() {
  return (
    <section id="about" className="py-24 px-6 scroll-mt-24" style={{ background: '#070c18' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionEyebrow>À Propos</SectionEyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4 leading-tight">
              Partenaire technique<br />
              <span className="text-slate-400">de confiance</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              IPPath est une SAS parisienne spécialisée dans le conseil en systèmes et logiciels informatiques (NAF 62.02A). Nous intervenons auprès des entreprises qui souhaitent moderniser, sécuriser ou scaler leur infrastructure technique.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              Notre approche combine pragmatisme opérationnel et vision stratégique — pour que chaque décision technique serve vos objectifs business à court et long terme.
            </p>
            <div className="flex flex-col gap-3">
              {[
                'ESN IT agile, à taille humaine, 100% senior',
                'Expertise cloud-native et DevOps certifiée',
                'Engagement sur des SLA définis contractuellement',
              ].map(item => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-blue-500/20">
                    <CheckCircle2 className="w-3 h-3 text-blue-400" />
                  </div>
                  <span className="text-sm text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              className="absolute inset-0 rounded-3xl"
              style={{ background: 'linear-gradient(135deg,rgba(37,99,235,0.15),rgba(6,182,212,0.08))', filter: 'blur(32px)' }}
            />
            <div className="relative rounded-2xl p-8 space-y-5 border border-white/[0.06] bg-white/[0.03]">
              <div className="flex items-center gap-4 pb-6 border-b border-white/[0.06]">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg,#2563eb,#1d4ed8)' }}
                >
                  <Network className="w-7 h-7 text-white" />
                </div>
                <div>
                  <div className="text-white font-bold text-lg">IPPath</div>
                  <div className="text-sm text-slate-400">SAS · Paris 18e</div>
                </div>
              </div>
              {[
                { label: 'Statut juridique', value: 'Société par Actions Simplifiée' },
                { label: 'SIREN',            value: '984 770 388' },
                { label: 'Code NAF',         value: '62.02A — Conseil en systèmes informatiques' },
                { label: 'Localisation',     value: '21B Rue du Simplon, 75018 Paris' },
                { label: 'Intervention',     value: 'Paris · Île-de-France · Full-remote' },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wide text-slate-500">{label}</span>
                  <span className="text-sm font-medium text-slate-300">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── World Map (étape 4) ──────────────────────────────────────────────────────

function MapSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <SectionEyebrow>Couverture géographique</SectionEyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
            Nos missions en Europe
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Consultants déployés en France et dans 6 pays européens — en présentiel, hybride ou full-remote selon vos besoins.
          </p>
        </div>
        <WorldMap
          lineColor="#3b82f6"
          dots={[
            { start: { lat: 48.8566, lng: 2.3522 }, end: { lat: 51.5074, lng: -0.1278 } },
            { start: { lat: 48.8566, lng: 2.3522 }, end: { lat: 52.52,   lng: 13.405  } },
            { start: { lat: 48.8566, lng: 2.3522 }, end: { lat: 40.4168, lng: -3.7038 } },
            { start: { lat: 48.8566, lng: 2.3522 }, end: { lat: 41.9028, lng: 12.4964 } },
            { start: { lat: 48.8566, lng: 2.3522 }, end: { lat: 37.9838, lng: 23.7275 } },
            { start: { lat: 48.8566, lng: 2.3522 }, end: { lat: 45.4642, lng: 9.19    } },
          ]}
        />
      </div>
    </section>
  )
}

// ─── Section candidats (étape 8) ─────────────────────────────────────────────

function CandidatesSection() {
  return (
    <section className="py-20 px-6" style={{ background: '#060b14' }}>
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6 border border-blue-500/20 bg-blue-500/5 text-blue-400">
          <UserCheck className="w-3.5 h-3.5" />
          Recrutement
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
          Vous êtes consultant IT ?
        </h2>
        <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
          Rejoignez notre réseau et accédez aux meilleures missions en France et en Europe. Nous travaillons uniquement avec des profils seniors disponibles rapidement.
        </p>
        <a
          href="mailto:recrutement@ippath.fr"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-white font-semibold text-sm border border-white/[0.15] hover:border-blue-400/40 hover:bg-blue-500/10 transition-colors"
        >
          Déposer mon profil <ArrowRight className="w-4 h-4" />
        </a>
        <p className="text-xs text-slate-600 mt-4">recrutement@ippath.fr</p>
      </div>
    </section>
  )
}

// ─── Footer (étape 9) ─────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/[0.06]" style={{ background: '#070c18' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-10 justify-between mb-8 pb-8 border-b border-white/[0.06]">

          <div className="flex flex-col gap-3 md:max-w-xs">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg,#2563eb,#1d4ed8)' }}
              >
                <Network className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-white font-bold">IP<span className="text-blue-400">Path</span></span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              ESN IT parisienne — conseil, infrastructure et placement de consultants seniors en moins de 48h.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-xs text-slate-500">
            <div className="flex flex-col gap-2">
              <span className="text-slate-400 font-semibold text-[11px] uppercase tracking-widest mb-1">Contact</span>
              <a href="mailto:contact@ippath.fr" className="hover:text-slate-300 transition-colors">contact@ippath.fr</a>
              <a href="mailto:recrutement@ippath.fr" className="hover:text-slate-300 transition-colors">recrutement@ippath.fr</a>
              <span>21B Rue du Simplon, 75018 Paris</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-slate-400 font-semibold text-[11px] uppercase tracking-widest mb-1">Informations légales</span>
              <span>SIRET : 984 770 388 00010</span>
              <span>TVA : FR24 984 770 388</span>
              <span>NAF : 62.02A</span>
              <span>Forme juridique : SAS</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-slate-400 font-semibold text-[11px] uppercase tracking-widest mb-1">Navigation</span>
              <a href="#expertise" className="hover:text-slate-300 transition-colors">Nos services</a>
              <a href="#profiles" className="hover:text-slate-300 transition-colors">Nos profils</a>
              <a href="#faq" className="hover:text-slate-300 transition-colors">FAQ</a>
              <a href="#contact" className="hover:text-slate-300 transition-colors">Contact</a>
            </div>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <p>© 2024 IPPATH SAS — Tous droits réservés.</p>
          <a href="/mentions-legales" className="hover:text-slate-400 transition-colors underline underline-offset-2">
            Mentions légales
          </a>
        </div>
      </div>
    </footer>
  )
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="dark" style={{ minHeight: '100vh', background: '#0a0f1e' }}>
      <Navbar1 />
      <Hero />
      <Feature108 />
      <ProcessSection />
      <Tech />
      <ProfilesSection />
      <Partners />
      <ComplianceSection />
      <Testimonials />
      <About />
      <MapSection />
      <FaqsSection />
      <Contact2 />
      <CandidatesSection />
      <Footer />
    </div>
  )
}
