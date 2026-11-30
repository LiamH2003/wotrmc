'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Shield,
  Axe,
  Flame,
  Download,
  Package,
  Boxes,
  Layers3,
  Hammer,
  Check,
  ArrowRight,
  ExternalLink,
  AlertTriangle,
  HardDrive,
  Settings,
} from 'lucide-react'
import GameIcon from '@/components/GameIcon'
import PageHero from '@/components/PageHero'
import FadeIn from '@/components/FadeIn'
import Footer from '@/components/Footer'

const PACKS = [
  {
    name: 'Season 4',
    version: 'Alpha',
    description: 'The current WOTRMC release. It is open to everyone and is actively being tested, so bugs can occur.',
    tag: 'Recommended',
    tagColor: 'bg-gold text-shadow',
    servers: ['Conquest of Arda'],
    icon: Shield,
  },
  {
    name: 'Older Lite Pack',
    version: 'Legacy',
    description: 'A legacy 1.7.10 setup with core mods, Weather, and extra building mods for older servers.',
    tag: 'Two Servers',
    tagColor: 'bg-emerald-800 text-parchment',
    servers: ['Conquest of Arda', 'Middle-earth: Reborn'],
    icon: Axe,
  },
  {
    name: 'Older Reborn Pack',
    version: 'Legacy',
    description: 'A trimmed 1.7.10 pack with no Weather or Chisel, designed for smoother legacy multiplayer.',
    tag: 'Reborn Only',
    tagColor: 'bg-blue-700 text-parchment',
    servers: ['Middle-earth: Reborn'],
    icon: Flame,
  },
]

const LAUNCHERS = [
  {
    id: 'technic',
    name: 'Technic Launcher',
    label: 'Recommended',
    description: 'The simplest official route for Season 4.',
    detail: 'Technic downloads, configures, and updates the complete modpack for you.',
    icon: Download,
    logoSrc: '/logos/technic.png',
    accent: 'bg-gold text-shadow',
    downloadUrl: 'https://www.technicpack.net/download',
    packUrl: 'https://www.technicpack.net/modpack/war-of-the-ring-season-4',
    downloadLabel: 'Download Technic Launcher',
    packLabel: 'Open Season 4 on Technic',
    bestFor: 'New players and anyone who wants the easiest setup',
    experience: 'Beginner friendly',
    fileSize: 'About 1.4 GB',
    requirements: ['A Minecraft account', 'Technic Launcher', 'At least 6 GB of allocated RAM'],
    notes: 'Season 4 is currently in alpha. Bugs are expected and feedback is welcome through Discord.',
    steps: [
      {
        title: 'Install Technic Launcher',
        body: 'Open the Technic download page and choose the Windows installer. Linux and Mac users can use the launcher file provided on the same page.',
      },
      {
        title: 'Sign in',
        body: 'Open Technic and sign in with the Minecraft account you use to play. This allows the launcher to start the correct game version.',
      },
      {
        title: 'Find the official pack',
        body: 'Open the Modpacks tab and search for “War of the Ring - Season 4”. Select the official WOTRMC Season 4 pack.',
      },
      {
        title: 'Install and allocate RAM',
        body: 'Click Install, wait for the 1.4 GB download, open the pack settings, and allocate at least 6 GB of RAM. 8 GB is recommended.',
      },
      {
        title: 'Press Play',
        body: 'Start the pack from Technic. Season 4 should join normally through the server menu after the game finishes loading.',
      },
    ],
  },
  {
    id: 'prism',
    name: 'Prism Launcher',
    label: 'Instance Import',
    description: 'Import WOTRMC into a separate, easy-to-manage game instance.',
    detail: 'Prism Launcher creates a separate WOTRMC instance from the official ZIP.',
    icon: Layers3,
    logoSrc: '/logos/prism.svg',
    accent: 'bg-blue-700 text-parchment',
    downloadUrl: 'https://github.com/wotrmc-public/wotrmc-releases/releases/latest/download/WOTRMC-Prism.zip',
    packUrl: 'https://github.com/wotrmc-public/wotrmc-releases/latest',
    downloadLabel: 'Download Prism instance ZIP',
    packLabel: 'View WOTRMC releases',
    bestFor: 'Players who want separate, easy-to-manage game instances',
    experience: 'Intermediate',
    fileSize: 'ZIP instance archive',
    requirements: ['Prism Launcher', 'Java supported by the pack', 'A Minecraft account'],
    notes: 'Keep WOTRMC in its own instance, separate from your other Minecraft setups.',
    steps: [
      {
        title: 'Download the Prism ZIP',
        body: 'Download the official WOTRMC Prism archive from GitHub Releases. Leave the ZIP compressed.',
      },
      {
        title: 'Open Import Instance',
        body: 'Open Prism Launcher and choose Add Instance, then Import from zip.',
      },
      {
        title: 'Choose the ZIP',
        body: 'Select WOTRMC-Prism.zip. Prism will create a separate WOTRMC instance and download the required files.',
      },
      {
        title: 'Check instance settings',
        body: 'Open the instance settings and assign at least 6 GB of RAM. 8 GB is recommended.',
      },
      {
        title: 'Launch WOTRMC',
        body: 'Start the imported instance and wait for Minecraft to load, then join WOTRMC.',
      },
    ],
  },
  {
    id: 'multimc',
    name: 'MultiMC',
    label: 'Instance Import',
    description: 'Import the WOTRMC instance into MultiMC.',
    detail: 'Use the same WOTRMC instance archive, with MultiMC’s import flow.',
    icon: Layers3,
    logoSrc: '/logos/multimc.svg',
    accent: 'bg-blue-700 text-parchment',
    downloadUrl: 'https://github.com/wotrmc-public/wotrmc-releases/releases/latest/download/WOTRMC-Prism.zip',
    packUrl: 'https://github.com/wotrmc-public/wotrmc-releases/latest',
    downloadLabel: 'Download MultiMC instance ZIP',
    packLabel: 'View WOTRMC releases',
    bestFor: 'Players already using MultiMC to manage Minecraft instances',
    experience: 'Intermediate',
    fileSize: 'ZIP instance archive',
    requirements: ['MultiMC', 'Java supported by the pack', 'A Minecraft account'],
    notes: 'This uses the WOTRMC Prism-compatible instance archive. Keep the pack in a separate instance.',
    steps: [
      {
        title: 'Download the instance ZIP',
        body: 'Download WOTRMC-Prism.zip from the official WOTRMC GitHub Releases page. Do not extract the archive.',
      },
      {
        title: 'Open MultiMC’s import option',
        body: 'In MultiMC, choose Add Instance, then Import from ZIP.',
      },
      {
        title: 'Select the WOTRMC ZIP',
        body: 'Choose WOTRMC-Prism.zip. MultiMC will read the archive and set up a separate instance.',
      },
      {
        title: 'Set memory for the pack',
        body: 'Open the instance settings and assign at least 6 GB of RAM. 8 GB is recommended.',
      },
      {
        title: 'Launch the instance',
        body: 'Start the WOTRMC instance, wait for the game to load, then join the server.',
      },
    ],
  },
  {
    id: 'modrinth',
    name: 'Modrinth',
    label: 'MRPACK',
    description: 'Import the modpack into a launcher that supports .mrpack files.',
    detail: 'The Modrinth format recreates the complete WOTRMC setup in compatible launchers.',
    icon: Package,
    logoSrc: '/logos/modrinth.svg',
    accent: 'bg-emerald-800 text-parchment',
    downloadUrl: 'https://github.com/wotrmc-public/wotrmc-releases/releases/latest/download/WOTRMC.mrpack',
    packUrl: 'https://github.com/wotrmc-public/wotrmc-releases/latest',
    downloadLabel: 'Download Modrinth MRPACK',
    packLabel: 'View WOTRMC releases',
    bestFor: 'Players already using a launcher with .mrpack support',
    experience: 'Intermediate',
    fileSize: 'MRPACK modpack file',
    requirements: ['An MRPACK compatible launcher', 'The correct Java runtime', 'A Minecraft account'],
    notes: 'The website does not select a single Modrinth launcher for you. Use the import feature supplied by your chosen launcher.',
    steps: [
      {
        title: 'Download the MRPACK',
        body: 'Save WOTRMC.mrpack from the official WOTRMC GitHub releases page.',
      },
      {
        title: 'Open the launcher importer',
        body: 'In a compatible launcher, choose Add Instance, Import Modpack, or Import from File.',
      },
      {
        title: 'Select WOTRMC.mrpack',
        body: 'Choose the downloaded file. The launcher will read the manifest and download the required mods.',
      },
      {
        title: 'Review memory and Java',
        body: 'Open the newly created instance and allocate at least 6 GB of RAM. Add the Java path only if your launcher asks for it.',
      },
      {
        title: 'Start the modpack',
        body: 'Press Play and wait for all mods to load. Join WOTRMC after the main menu appears.',
      },
    ],
  },
  {
    id: 'curseforge',
    name: 'CurseForge',
    label: 'Custom Profile',
    description: 'Use the WOTRMC ZIP with an existing CurseForge setup.',
    detail: 'CurseForge imports the ZIP as a custom Minecraft profile.',
    icon: Boxes,
    logoSrc: '/logos/curseforge.svg',
    accent: 'bg-orange-800 text-parchment',
    downloadUrl: 'https://github.com/wotrmc-public/wotrmc-releases/releases/latest/download/WOTRMC-CurseForge.zip',
    packUrl: 'https://github.com/wotrmc-public/wotrmc-releases/latest',
    downloadLabel: 'Download CurseForge ZIP',
    packLabel: 'View WOTRMC releases',
    bestFor: 'CurseForge users who want WOTRMC in a custom profile',
    experience: 'Intermediate',
    fileSize: 'ZIP custom profile',
    requirements: ['The CurseForge app', 'Minecraft installed through CurseForge', 'A Minecraft account'],
    notes: 'The available import option and profile name can vary with CurseForge app updates.',
    steps: [
      {
        title: 'Download the CurseForge ZIP',
        body: 'Save the official WOTRMC-CurseForge.zip archive. You do not need to extract it first.',
      },
      {
        title: 'Open Minecraft in CurseForge',
        body: 'Select Minecraft, then look for Import, Create Custom Profile, or Add from ZIP depending on your app version.',
      },
      {
        title: 'Import the archive',
        body: 'Choose WOTRMC-CurseForge.zip. CurseForge will create the custom profile and prepare its mods.',
      },
      {
        title: 'Allocate memory',
        body: 'Open profile settings and assign at least 6 GB of RAM. 8 GB is recommended for a more stable experience.',
      },
      {
        title: 'Launch and join',
        body: 'Press Play on the imported profile. Once Minecraft loads, use the WOTRMC server menu or server address.',
      },
    ],
  },
  {
    id: 'manual',
    name: 'Older Manual Pack',
    label: 'Minecraft 1.7.10',
    description: 'The legacy route for older WOTRMC servers before Season 4.',
    detail: 'This method requires manual Forge installation and correct placement of mod files.',
    icon: Hammer,
    logoSrc: null,
    accent: 'bg-ember-dark text-parchment',
    downloadUrl: 'https://www.dropbox.com/scl/fi/09avffbifjp4dy5z8y7a1/WOTRMC-1.3.6.1-Lite.zip?rlkey=0bq8yk8ts2ptwa3gmy9k2t0je&dl=1',
    packUrl: 'https://wotrmc.com/playnow',
    downloadLabel: 'Download WOTRMC Lite',
    packLabel: 'View older pack options',
    bestFor: 'Players joining an older server or troubleshooting legacy installs',
    experience: 'Advanced',
    fileSize: 'ZIP mod folder',
    requirements: ['Minecraft 1.7.10', 'Forge for 1.7.10', 'Correct access to the Minecraft folder'],
    notes: 'The Reborn pack is only for Middle-earth: Reborn. The Lite and Heavy packs support Conquest of Arda and Middle-earth: Reborn.',
    steps: [
      {
        title: 'Install Minecraft 1.7.10 with Forge',
        body: 'Use the official Forge 1.7.10 tutorial linked by WOTRMC. Vanilla Minecraft alone cannot connect to this legacy setup.',
      },
      {
        title: 'Choose the correct older pack',
        body: 'Lite supports both older servers. Heavy adds mods for higher-end systems. Reborn is trimmed and only works on Middle-earth: Reborn.',
      },
      {
        title: 'Copy the pack files',
        body: 'Download the chosen ZIP and place its contents in the matching Minecraft installation folder. Keep Forge and the mod files in the correct locations.',
      },
      {
        title: 'Add the resource pack',
        body: 'The MEJustSounds resource pack is optional but recommended. Install it in the resource pack menu for improved sounds and atmosphere.',
      },
      {
        title: 'Connect by server address',
        body: 'Add wotrmc-world1.com to Minecraft Multiplayer and join. Use this only for the legacy server setup described on the WOTRMC website.',
      },
    ],
  },
]

export default function PlayNowPage() {
  const [activeLauncher, setActiveLauncher] = useState(LAUNCHERS[0].id)
  const selectedLauncher = LAUNCHERS.find((launcher) => launcher.id === activeLauncher) ?? LAUNCHERS[0]

  return (
    <main>
      <PageHero
        eyebrow="Play Now"
        title="Download, Install, and Join"
        subtitle="Choose your launcher, follow its setup guide, and get ready to enter Middle Earth."
        backgroundSrc="/fortress.webp"
        centerContent
        showParticles
      />

      <section className="relative py-24 bg-shadow">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-12">
            <p className="font-cinzel text-gold/50 text-[11px] tracking-[0.35em] uppercase mb-3">Choose Your Path</p>
            <h2 className="font-cinzel-decorative text-4xl md:text-5xl text-parchment">Select a Launcher</h2>
            <p className="font-garamond italic text-parchment/40 mt-3 text-lg max-w-2xl mx-auto">
              Choose the method you already know, or start with Technic for the shortest journey to Season 4.
            </p>
            <div className="mt-5 mx-auto w-48 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          </FadeIn>

          <FadeIn y={20}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3" role="tablist" aria-label="WOTRMC download methods">
              {LAUNCHERS.map((launcher) => {
                const Icon = launcher.icon
                const isActive = launcher.id === activeLauncher
                const logoSize = launcher.id === 'prism' ? 'h-7 w-24' : launcher.id === 'technic' ? 'h-9 w-9' : 'h-10 w-10'

                return (
                  <button
                    key={launcher.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="launcher-guide"
                    onClick={() => setActiveLauncher(launcher.id)}
                    className={`relative flex h-full min-h-[190px] flex-col text-left border p-5 transition-all duration-300 group ${
                      isActive
                        ? 'border-gold/60 bg-gold/[0.08] shadow-[0_0_30px_rgba(201,168,76,0.08)]'
                        : 'border-gold/15 bg-shadow-mid hover:border-gold/35'
                    }`}
                  >
                    <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/40" />
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/40" />
                    <div className="mb-5 flex h-12 shrink-0 items-start justify-between gap-3">
                      <div className={`flex h-12 min-w-12 items-center justify-center border px-1 ${isActive ? 'border-gold/50 bg-gold/10 text-gold' : 'border-gold/15 text-parchment/50 group-hover:text-gold/70'}`}>
                        {launcher.logoSrc ? (
                          <img src={launcher.logoSrc} alt="" className={`${logoSize} object-contain`} />
                        ) : (
                          <Icon className="h-5 w-5" strokeWidth={1.5} />
                        )}
                      </div>
                      {launcher.id === 'technic' && (
                        <span className="whitespace-nowrap font-cinzel text-[8px] px-2 py-1 bg-gold text-shadow uppercase tracking-[0.16em]">Best Choice</span>
                      )}
                    </div>
                    <h3 className="mb-2 min-h-10 font-cinzel text-sm leading-5 text-parchment uppercase tracking-[0.12em]">{launcher.name}</h3>
                    <p className="min-h-[4.5rem] font-garamond text-parchment/50 text-sm leading-relaxed">{launcher.description}</p>
                    <div className={`mt-auto flex items-center gap-2 pt-4 font-cinzel text-[9px] uppercase tracking-[0.18em] ${isActive ? 'text-gold' : 'text-parchment/30'}`}>
                      <span>{isActive ? 'Selected' : 'View guide'}</span>
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </button>
                )
              })}
            </div>
            <p className="mt-4 text-right font-garamond text-xs text-parchment/30">
              The <a href="https://github.com/PrismLauncher/PrismLauncher" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-parchment/60">Prism Launcher logo</a> is by its contributors under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-parchment/60">CC BY-SA 4.0</a>. Other logos identify their respective launchers.
            </p>
          </FadeIn>

          <motion.div
            id="launcher-guide"
            key={selectedLauncher.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-6 border border-gold/20 bg-shadow-mid"
          >
            <div className="grid lg:grid-cols-[minmax(0,1fr)_320px]">
              <div className="p-6 md:p-8 lg:p-10">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8 pb-7 border-b border-gold/10">
                  <div>
                    <p className="font-cinzel text-gold/50 text-[10px] uppercase tracking-[0.25em] mb-2">{selectedLauncher.label}</p>
                    <div className="flex min-w-0 items-center gap-3">
                      {selectedLauncher.logoSrc ? (
                        <img
                          src={selectedLauncher.logoSrc}
                          alt=""
                          className={`${selectedLauncher.id === 'prism' ? 'h-8 w-24' : selectedLauncher.id === 'technic' ? 'h-9 w-9' : 'h-10 w-10'} object-contain`}
                        />
                      ) : (
                        <selectedLauncher.icon className="h-8 w-8 text-gold" strokeWidth={1.5} />
                      )}
                      <h3 className={`font-cinzel-decorative text-parchment ${
                        selectedLauncher.id === 'technic' || selectedLauncher.id === 'prism'
                          ? 'whitespace-nowrap text-xl sm:text-2xl'
                          : 'text-3xl md:text-4xl'
                      }`}>{selectedLauncher.name}</h3>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={selectedLauncher.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="clip-skew inline-flex items-center gap-2 px-5 py-3 bg-gold hover:bg-gold-light font-cinzel font-bold text-shadow text-[10px] uppercase tracking-[0.15em] transition-colors"
                    >
                      <Download className="h-4 w-4" />
                      {selectedLauncher.downloadLabel}
                    </a>
                  </div>
                </div>

                <div className="space-y-0">
                  {selectedLauncher.steps.map((step, index) => (
                    <div key={step.title} className="relative grid grid-cols-[44px_minmax(0,1fr)] gap-4 pb-7 last:pb-0">
                      {index < selectedLauncher.steps.length - 1 && (
                        <div className="absolute left-[21px] top-11 bottom-0 w-px bg-gold/15" />
                      )}
                      <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-shadow text-gold font-cinzel text-sm">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      <div className="pt-1">
                        <h4 className="font-cinzel text-sm text-parchment uppercase tracking-[0.12em] mb-2">{step.title}</h4>
                        <p className="font-garamond text-parchment/55 text-[15px] leading-relaxed max-w-2xl">{step.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="border-t lg:border-t-0 lg:border-l border-gold/15 p-6 md:p-8 bg-shadow">
                <p className="font-cinzel text-gold/50 text-[10px] uppercase tracking-[0.25em] mb-5">Before You Begin</p>

                <div className="space-y-5">
                  <div>
                    <div className="flex items-center gap-2 text-parchment/80 font-cinzel text-[11px] uppercase tracking-wider mb-2">
                      <Check className="h-4 w-4 text-gold" />
                      Best for
                    </div>
                    <p className="font-garamond text-parchment/50 text-sm leading-relaxed">{selectedLauncher.bestFor}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="border border-gold/10 p-3">
                      <Settings className="h-4 w-4 text-gold/70 mb-2" />
                      <p className="font-cinzel text-[8px] text-parchment/30 uppercase tracking-wider">Difficulty</p>
                      <p className="font-cinzel text-[10px] text-parchment/70 mt-1">{selectedLauncher.experience}</p>
                    </div>
                    <div className="border border-gold/10 p-3">
                      <HardDrive className="h-4 w-4 text-gold/70 mb-2" />
                      <p className="font-cinzel text-[8px] text-parchment/30 uppercase tracking-wider">Download</p>
                      <p className="font-cinzel text-[10px] text-parchment/70 mt-1">{selectedLauncher.fileSize}</p>
                    </div>
                  </div>

                  <div>
                    <p className="font-cinzel text-[10px] text-parchment/80 uppercase tracking-wider mb-3">You will need</p>
                    <ul className="space-y-2">
                      {selectedLauncher.requirements.map((requirement) => (
                        <li key={requirement} className="flex items-start gap-2 font-garamond text-parchment/50 text-sm">
                          <span className="mt-[7px] h-1 w-1 rounded-full bg-gold/70 shrink-0" />
                          {requirement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border border-gold/15 bg-gold/[0.04] p-4">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                      <p className="font-garamond text-parchment/55 text-sm leading-relaxed">{selectedLauncher.notes}</p>
                    </div>
                  </div>

                  <a
                    href={selectedLauncher.packUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-cinzel text-[9px] text-gold/70 hover:text-gold uppercase tracking-[0.16em] transition-colors"
                  >
                    {selectedLauncher.packLabel}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </aside>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-24 bg-shadow-mid">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <p className="font-cinzel text-gold/50 text-[11px] uppercase tracking-[0.35em] mb-3">Know Your Version</p>
            <h2 className="font-cinzel-decorative text-4xl md:text-5xl text-parchment">Choose the Right Realm</h2>
            <p className="font-garamond italic text-parchment/40 mt-3 text-lg">Season 4 is the current release. The older packs use Minecraft 1.7.10 and should only be used for the legacy servers they support.</p>
          </FadeIn>

          <div className="grid gap-5 lg:grid-cols-3">
            {PACKS.map((pack, index) => (
              <FadeIn key={pack.name} delay={index * 0.08} y={24}>
                <article className="relative rounded-3xl border border-gold/15 bg-shadow p-6 h-full hover:border-gold/30 transition-all duration-300">
                  <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-gold/40" />
                  <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-gold/40" />
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-gold/40" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gold/40" />

                  <div className="flex items-center justify-between mb-5 gap-4">
                    <GameIcon icon={pack.icon} size={36} />
                    <span className={`font-cinzel text-[9px] px-2 py-1 uppercase tracking-[0.2em] ${pack.tagColor}`}>{pack.tag}</span>
                  </div>

                  <h3 className="font-cinzel text-xl text-parchment uppercase tracking-wider mb-2">{pack.name}</h3>
                  <p className="font-cinzel text-[10px] text-gold/40 uppercase tracking-[0.25em] mb-4">{pack.version}</p>
                  <p className="font-garamond text-parchment/55 leading-relaxed mb-6 text-sm">{pack.description}</p>

                  <div className="space-y-2">
                    {pack.servers.map((server) => (
                      <div key={server} className="flex items-center gap-2 text-parchment/70 text-sm font-cinzel">
                        <span className="h-2 w-2 rounded-full bg-gold/60 block" />
                        <span>{server}</span>
                      </div>
                    ))}
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
