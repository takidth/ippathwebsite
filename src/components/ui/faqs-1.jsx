import React from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const questions = [
  {
    id: 'item-1',
    title: "Qu'est-ce qu'IPPath ?",
    content:
      "IPPath est une SAS de conseil en systèmes informatiques basée à Paris 18e. Nous accompagnons les entreprises dans la conception, le déploiement et l'exploitation de leurs infrastructures IT, avec des consultants seniors spécialisés dans 9 domaines : DevOps, Cloud, DBA, Systèmes, Monitoring, Infrastructure, Développement, AMOA et Pilotage de projets.",
  },
  {
    id: 'item-2',
    title: "En quoi IPPath se différencie-t-il d'une ESN classique ?",
    content:
      "Contrairement aux ESN, IPPath n'est pas un simple fournisseur de ressources. Nous intervenons en tant que partenaire technique engagé sur des objectifs clairs. Nos consultants sont tous seniors, sélectionnés pour leur expertise opérationnelle, et nous privilégions des missions à impact mesurable plutôt que des TMA longue durée.",
  },
  {
    id: 'item-3',
    title: "Quel est le délai de démarrage d'une mission ?",
    content:
      "Nous vous présentons un premier profil sous 48h après réception de votre besoin. Notre processus est simple : un échange pour cadrer le besoin, une sélection de profils qualifiés sous 48h, puis un démarrage de mission rapide dès validation de votre côté.",
  },
  {
    id: 'item-4',
    title: 'Pour quels types de clients intervenez-vous ?',
    content:
      "Nous travaillons principalement avec des ETI et des scale-ups tech qui ont des infrastructures critiques à opérer ou à moderniser. Nos clients sont typiquement des DSI, CTO ou responsables infrastructure qui cherchent une expertise technique pointue sans les contraintes d'un recrutement.",
  },
  {
    id: 'item-5',
    title: 'Proposez-vous des SLA contractuels ?',
    content:
      "Oui. Pour les missions MCO & Exploitation, nous définissons des SLA adaptés à votre activité, incluant des engagements d'astreinte N2/N3, de temps de réponse et de disponibilité de service. Les niveaux de service sont négociés et formalisés contractuellement dès le départ.",
  },
  {
    id: 'item-6',
    title: 'Travaillez-vous à distance ou en présentiel ?',
    content:
      "IPPath place des consultants partout en France (Paris, Lyon, Bordeaux, Nantes, Lille...) et en Europe (Belgique, Luxembourg, Suisse, Allemagne, UK). Full-remote, hybride ou présentiel selon vos besoins.",
  },
  {
    id: 'item-7',
    title: 'Comment démarrer un projet avec IPPath ?',
    content:
      "Contactez-nous via le formulaire ci-dessous ou par email à contact@ippath.fr. Nous organisons un premier échange pour qualifier votre besoin, puis proposons une approche et une estimation sous 48h.",
  },
]

export function FaqsSection() {
  return (
    <section
      id="faq"
      className="py-24 px-6 scroll-mt-24"
      style={{ background: '#070c18' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-blue-400 block mb-3">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
            Questions fréquentes
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Retrouvez les réponses aux questions les plus courantes sur nos services, nos méthodes et notre organisation.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue="item-1"
          >
            {questions.map((item) => (
              <AccordionItem
                value={item.id}
                key={item.id}
                className="border-b border-white/[0.06] last:border-b-0"
              >
                <AccordionTrigger className="py-5 text-sm font-medium text-slate-200 hover:text-white text-left">
                  {item.title}
                </AccordionTrigger>
                <AccordionContent className="text-slate-400 leading-relaxed pb-5">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <p className="text-slate-500 mt-8 text-sm">
            Vous ne trouvez pas la réponse ?{' '}
            <a href="#contact" className="text-blue-400 hover:text-blue-300 transition-colors">
              Contactez notre équipe
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
