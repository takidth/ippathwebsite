import { PlusIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function LogoCloud({ className, ...props }) {
  return (
    <div
      className={cn('relative grid grid-cols-2 border-x border-white/[0.06] md:grid-cols-4', className)}
      {...props}
    >
      <div className="-translate-x-1/2 -top-px pointer-events-none absolute left-1/2 w-screen border-t border-white/[0.06]" />

      <LogoCard
        className="relative border-r border-b border-white/[0.06] bg-white/[0.02]"
        logo={{ src: 'https://cdn.simpleicons.org/microsoftazure', alt: 'Microsoft Azure' }}
        label="Azure"
      >
        <PlusIcon className="-right-[12.5px] -bottom-[12.5px] absolute z-10 size-6 text-white/20" strokeWidth={1} />
      </LogoCard>

      <LogoCard
        className="border-b border-white/[0.06]"
        logo={{ src: 'https://cdn.simpleicons.org/amazonaws', alt: 'Amazon Web Services' }}
        label="AWS"
      />

      <LogoCard
        className="relative border-r border-b border-white/[0.06] md:bg-white/[0.02]"
        logo={{ src: 'https://cdn.simpleicons.org/googlecloud', alt: 'Google Cloud Platform' }}
        label="Google Cloud"
      >
        <PlusIcon className="-right-[12.5px] -bottom-[12.5px] absolute z-10 size-6 text-white/20" strokeWidth={1} />
        <PlusIcon className="-bottom-[12.5px] -left-[12.5px] absolute z-10 hidden size-6 text-white/20 md:block" strokeWidth={1} />
      </LogoCard>

      <LogoCard
        className="relative border-b border-white/[0.06] bg-white/[0.02] md:bg-transparent"
        logo={{ src: 'https://cdn.simpleicons.org/kubernetes', alt: 'Kubernetes' }}
        label="Kubernetes"
      />

      <LogoCard
        className="relative border-r border-b border-white/[0.06] bg-white/[0.02] md:border-b-0 md:bg-transparent"
        logo={{ src: 'https://cdn.simpleicons.org/docker', alt: 'Docker' }}
        label="Docker"
      >
        <PlusIcon className="-right-[12.5px] -bottom-[12.5px] md:-left-[12.5px] absolute z-10 size-6 text-white/20 md:hidden" strokeWidth={1} />
      </LogoCard>

      <LogoCard
        className="border-b border-white/[0.06] bg-transparent md:border-r md:border-b-0 md:bg-white/[0.02]"
        logo={{ src: 'https://cdn.simpleicons.org/terraform', alt: 'Terraform' }}
        label="Terraform"
      />

      <LogoCard
        className="border-r border-white/[0.06]"
        logo={{ src: 'https://cdn.simpleicons.org/gitlab', alt: 'GitLab' }}
        label="GitLab"
      />

      <LogoCard
        className="bg-white/[0.02]"
        logo={{ src: 'https://cdn.simpleicons.org/hashicorp', alt: 'HashiCorp' }}
        label="HashiCorp"
      />

      <div className="-translate-x-1/2 -bottom-px pointer-events-none absolute left-1/2 w-screen border-b border-white/[0.06]" />
    </div>
  )
}

function LogoCard({ logo, label, className, children, ...props }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-2 bg-transparent px-4 py-8 md:p-8 relative',
        className
      )}
      {...props}
    >
      <img
        alt={logo.alt}
        className="pointer-events-none h-5 select-none brightness-0 invert opacity-50 hover:opacity-90 transition-opacity"
        src={logo.src}
        style={{ height: 'auto', maxHeight: '28px', maxWidth: '100px', objectFit: 'contain' }}
      />
      {label && (
        <span className="text-[10px] text-slate-600 font-medium tracking-wide uppercase">{label}</span>
      )}
      {children}
    </div>
  )
}
