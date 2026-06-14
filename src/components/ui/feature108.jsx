import * as TabsPrimitive from '@radix-ui/react-tabs'
import { Layers, Cpu, GitBranch, MonitorCheck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const defaultTabs = [
  {
    value: 'tab-1',
    icon: <Layers className="h-auto w-4 shrink-0" />,
    label: 'Conseil & Stratégie',
    content: {
      badge: 'Stratégie IT',
      title: 'Architecture robuste, alignée sur vos objectifs.',
      description:
        "Accompagnement des décideurs dans la définition d'une architecture IT robuste, scalable et alignée sur les objectifs métier. Audit, feuille de route et gouvernance IT.",
      buttonText: 'En savoir plus',
      imageSrc: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80',
      imageAlt: 'Conseil IT',
    },
  },
  {
    value: 'tab-2',
    icon: <Cpu className="h-auto w-4 shrink-0" />,
    label: 'Ingénierie Système',
    content: {
      badge: 'Infrastructure',
      title: "Infrastructure haute disponibilité, on-premise ou cloud.",
      description:
        "Conception et déploiement d'infrastructures de production haute disponibilité. Infrastructure as Code, haute disponibilité, observabilité et monitoring.",
      buttonText: 'Découvrir',
      imageSrc: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
      imageAlt: 'Ingénierie Système',
    },
  },
  {
    value: 'tab-3',
    icon: <GitBranch className="h-auto w-4 shrink-0" />,
    label: 'Intégration & DevOps',
    content: {
      badge: 'DevOps',
      title: 'Automatisez vos pipelines, accélérez vos livraisons.',
      description:
        "Automatisation des pipelines CI/CD, conteneurisation et orchestration pour accélérer vos cycles de livraison. Kubernetes, Docker, GitOps et IaC.",
      buttonText: 'Voir les outils',
      imageSrc: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
      imageAlt: 'DevOps',
    },
  },
  {
    value: 'tab-4',
    icon: <MonitorCheck className="h-auto w-4 shrink-0" />,
    label: 'MCO & Exploitation',
    content: {
      badge: 'Exploitation',
      title: 'Maintien en condition opérationnelle de vos plateformes.',
      description:
        "MCO de vos plateformes critiques avec des SLA adaptés. Astreinte et support N2/N3, patch management, capacity planning.",
      buttonText: 'Voir les SLA',
      imageSrc: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
      imageAlt: 'MCO',
    },
  },
]

const Feature108 = ({
  badge = 'Nos Services',
  heading = 'Une expertise à 360° pour votre infrastructure',
  description = "De la stratégie à l'exploitation, IPPath couvre l'intégralité du cycle de vie de vos systèmes.",
  tabs = defaultTabs,
}) => {
  return (
    <section className="py-24 px-6 scroll-mt-24" id="expertise">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-3 text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-blue-400">
            {badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight max-w-2xl">
            {heading}
          </h2>
          <p className="text-slate-400 max-w-xl">{description}</p>
        </div>

        <TabsPrimitive.Root defaultValue={tabs[0].value}>
          <TabsPrimitive.List className="flex flex-col sm:flex-row items-center justify-center gap-2 flex-wrap">
            {tabs.map((tab) => (
              <TabsPrimitive.Trigger
                key={tab.value}
                value={tab.value}
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-400 data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-300 data-[state=active]:border-blue-500/30 border border-transparent hover:text-slate-200 transition-all"
              >
                {tab.icon} {tab.label}
              </TabsPrimitive.Trigger>
            ))}
          </TabsPrimitive.List>

          <div className="mt-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 lg:p-12">
            {tabs.map((tab) => (
              <TabsPrimitive.Content
                key={tab.value}
                value={tab.value}
                className="grid place-items-center gap-12 lg:grid-cols-2 lg:gap-10"
              >
                <div className="flex flex-col gap-4">
                  <Badge variant="outline" className="w-fit border-white/[0.06] text-slate-400 text-xs">
                    {tab.content.badge}
                  </Badge>
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                    {tab.content.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">{tab.content.description}</p>
                  <Button
                    className="mt-2 w-fit gap-2 bg-blue-600 hover:bg-blue-500 text-white"
                    size="lg"
                  >
                    {tab.content.buttonText}
                  </Button>
                </div>
                <img
                  src={tab.content.imageSrc}
                  alt={tab.content.imageAlt}
                  className="rounded-xl w-full h-64 object-cover"
                />
              </TabsPrimitive.Content>
            ))}
          </div>
        </TabsPrimitive.Root>
      </div>
    </section>
  )
}

export { Feature108 }
