import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { MapPin, Mail, Globe } from 'lucide-react'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xeenolpb'

export const Contact2 = ({
  title = 'Recevoir des profils',
  description = "Décrivez votre besoin IT et recevez une sélection de consultants qualifiés sous 48h. Aucun engagement, réponse garantie.",
  email = 'contact@ippath.fr',
  web = { label: 'ippath.fr', url: '#' },
}) => {
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    const data = Object.fromEntries(new FormData(e.target))

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        setStatus('success')
        e.target.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const isSending = status === 'sending'

  return (
    <section className="py-24 px-6 scroll-mt-24" id="contact">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

          {/* Left — info */}
          <div className="flex flex-col gap-10 lg:max-w-sm">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-blue-400 block mb-3">
                Contact
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
                {title}
              </h2>
              <p className="text-slate-400 leading-relaxed">{description}</p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-white mb-5">Coordonnées</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 bg-blue-500/10">
                    <MapPin className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5 uppercase tracking-wide">Adresse</div>
                    <div className="text-sm text-slate-300">21B Rue du Simplon, 75018 Paris</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 bg-blue-500/10">
                    <Mail className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5 uppercase tracking-wide">Email</div>
                    <a href={`mailto:${email}`} className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
                      {email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 bg-blue-500/10">
                    <Globe className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5 uppercase tracking-wide">Web</div>
                    <a href={web.url} target="_blank" rel="noreferrer" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
                      {web.label}
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Right — form */}
          <form
            onSubmit={handleSubmit}
            className="flex-1 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-8 flex flex-col gap-5"
          >
            {/* Prénom + Nom */}
            <div className="flex gap-4">
              <div className="grid w-full gap-1.5">
                <Label htmlFor="firstname" className="text-xs font-medium text-slate-400 uppercase tracking-wide">Prénom</Label>
                <Input type="text" id="firstname" name="firstname" placeholder="Jean" required />
              </div>
              <div className="grid w-full gap-1.5">
                <Label htmlFor="lastname" className="text-xs font-medium text-slate-400 uppercase tracking-wide">Nom</Label>
                <Input type="text" id="lastname" name="lastname" placeholder="Dupont" required />
              </div>
            </div>

            {/* Email */}
            <div className="grid gap-1.5">
              <Label htmlFor="email" className="text-xs font-medium text-slate-400 uppercase tracking-wide">Email professionnel</Label>
              <Input type="email" id="email" name="email" placeholder="jean@entreprise.fr" required />
            </div>

            {/* Type de profil recherché */}
            <div className="grid gap-1.5">
              <Label htmlFor="profile" className="text-xs font-medium text-slate-400 uppercase tracking-wide">Type de profil recherché</Label>
              <Input
                type="text"
                id="profile"
                name="profile"
                placeholder="Ex : Ingénieur DevOps senior, Architecte Cloud AWS…"
              />
            </div>

            {/* Délai souhaité */}
            <div className="grid gap-1.5">
              <Label htmlFor="deadline" className="text-xs font-medium text-slate-400 uppercase tracking-wide">Délai souhaité</Label>
              <select
                id="deadline"
                name="deadline"
                className="flex h-10 w-full rounded-md border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-colors"
              >
                <option value="" className="bg-[#0d1117] text-slate-300">Sélectionner un délai</option>
                <option value="urgent-48h" className="bg-[#0d1117] text-slate-300">Urgent — moins de 48h</option>
                <option value="1-semaine" className="bg-[#0d1117] text-slate-300">1 semaine</option>
                <option value="1-mois" className="bg-[#0d1117] text-slate-300">1 mois</option>
                <option value="plus" className="bg-[#0d1117] text-slate-300">Plus de 1 mois</option>
              </select>
            </div>

            {/* Besoin IT */}
            <div className="grid gap-1.5">
              <Label htmlFor="need" className="text-xs font-medium text-slate-400 uppercase tracking-wide">Décrivez votre besoin IT</Label>
              <Textarea
                id="need"
                name="need"
                placeholder="Stack technique, contexte du projet, durée de mission estimée, contraintes particulières…"
                className="min-h-[120px]"
              />
            </div>

            {/* Feedback messages */}
            {status === 'success' && (
              <p className="text-sm text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-lg px-4 py-3">
                Message envoyé ! Nous revenons vers vous sous 48h.
              </p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
                Une erreur est survenue, contactez-nous directement à{' '}
                <a href={`mailto:${email}`} className="underline underline-offset-2 hover:text-red-300 transition-colors">
                  {email}
                </a>
              </p>
            )}

            <Button
              type="submit"
              disabled={isSending || status === 'success'}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white transition-colors mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
              size="lg"
            >
              {isSending ? 'Envoi en cours…' : 'Recevoir des profils'}
            </Button>

            <p className="text-xs text-slate-600 text-center">
              Réponse garantie sous 48h · Aucun engagement
            </p>
          </form>

        </div>
      </div>
    </section>
  )
}
