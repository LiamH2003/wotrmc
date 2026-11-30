import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  Compass,
  Crown,
  Handshake,
  Map,
  Shield,
  Swords,
  UsersRound,
} from 'lucide-react'
import type { StaticImageData } from 'next/image'
import PageHero from '@/components/PageHero'
import FadeIn from '@/components/FadeIn'
import Footer from '@/components/Footer'
import frontMap from '@/app/images/front_map.jpg'
import minasTirith from '@/app/images/c_minas_tirith2.webp'
import erebor from '@/app/images/c_erebor2.webp'
import blackGate from '@/app/images/c_blackgate.webp'
import tirith from '@/app/images/tirith.webp'

const LANDMARKS: { name: string; detail: string; image: StaticImageData; alt: string }[] = [
  {
    name: 'Minas Tirith',
    detail: 'The White City of Gondor',
    image: minasTirith,
    alt: 'Minas Tirith rising above the surrounding landscape',
  },
  {
    name: 'Erebor',
    detail: 'The halls beneath the Lonely Mountain',
    image: erebor,
    alt: 'The walled town of Dale beneath the Lonely Mountain',
  },
  {
    name: 'The Black Gate',
    detail: 'The threshold of Mordor',
    image: blackGate,
    alt: 'The dark towers and walls of the Black Gate',
  },
]

const ADVENTURES = [
  {
    icon: Compass,
    title: 'Explore Middle-earth',
    description: 'Travel through a vast world of familiar landmarks, hidden places, and discoveries waiting off the main road.',
  },
  {
    icon: Crown,
    title: 'Build your place',
    description: 'Create a Seat, gather residents, and shape a home for your people within the wider world.',
  },
  {
    icon: Handshake,
    title: 'Make your alliances',
    description: 'Build relationships with other players, form kingdoms, and decide where your loyalties lie.',
  },
  {
    icon: Swords,
    title: 'Take part in the war',
    description: 'Raise troops with your allies and join sieges that can change who controls a stronghold.',
  },
  {
    icon: BookOpen,
    title: 'Write your own story',
    description: 'Follow quests, uncover artifacts, and earn Renown as your character finds a place in Middle-earth.',
  },
  {
    icon: Shield,
    title: 'Progress through play',
    description: 'Earn titles, gear, and roles by taking part in the world. The focus is on how you play, not how much you spend.',
  },
]

export default function InfoPage() {
  return (
    <main>
      <PageHero
        eyebrow="About War of the Ring MC"
        title="A world built together."
        subtitle="A Middle-earth Minecraft project shaped by its developer, staff team, and community for more than six years."
        backgroundSrc={tirith.src}
        darkenBackground
        showParticles
      />

      <section className="relative overflow-hidden border-y border-gold/15 bg-shadow-mid py-16 sm:py-24">
        <div className="pointer-events-none absolute -left-48 top-20 h-[30rem] w-[30rem] rounded-full bg-gold/[0.035] blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10">
          <FadeIn>
            <p className="mb-3 font-cinzel text-[10px] uppercase tracking-[0.35em] text-gold/60 sm:text-[11px]">
              I · The project
            </p>
            <h2 className="font-cinzel-decorative text-3xl leading-tight text-parchment sm:text-4xl lg:text-5xl">
              More than a map. A world to make your own.
            </h2>
            <p className="mt-6 font-garamond text-lg leading-relaxed text-parchment/65 sm:text-xl">
              War of the Ring MC brings the Lord of the Rings Minecraft Mod into a shared
              Middle-earth experience. We have spent years developing the mod and building a
              world where players can explore, form communities, and create stories together.
            </p>
            <p className="mt-4 font-garamond text-lg leading-relaxed text-parchment/55">
              From well-known cities to distant wilds, the world is a setting for more than
              sightseeing. Choose a people, find your allies, build a Seat, and decide how you
              will take part in the unfolding war.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-8 bg-gold/45" />
              <p className="font-garamond text-sm italic text-gold/70">A living world, shaped by the people in it</p>
            </div>
          </FadeIn>

          <FadeIn y={24}>
            <figure className="relative aspect-[4/3] overflow-hidden border border-gold/20 bg-shadow-light">
              <Image
                src={frontMap}
                alt="A sweeping view across the Middle-earth map"
                fill
                sizes="(max-width: 1023px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-shadow/90 via-shadow/10 to-shadow/5" />
              <div className="absolute left-5 top-5 border border-gold/35 bg-shadow/60 px-3 py-1.5 font-cinzel text-[9px] uppercase tracking-[0.2em] text-gold/85 backdrop-blur-sm">
                The world of WOTRMC
              </div>
              <figcaption className="absolute bottom-5 left-5 right-5">
                <p className="font-cinzel text-[9px] uppercase tracking-[0.28em] text-gold/70">A realm to roam</p>
                <p className="mt-1 font-cinzel-decorative text-2xl text-parchment sm:text-3xl">Middle-earth awaits.</p>
              </figcaption>
              <span className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l border-t border-gold/70" />
              <span className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b border-r border-gold/70" />
            </figure>
          </FadeIn>
        </div>
      </section>

      <section className="relative bg-shadow py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-10">
          <header className="mb-9 flex flex-wrap items-end justify-between gap-5 border-b border-gold/15 pb-6 sm:mb-12 sm:pb-8">
            <div className="max-w-3xl">
              <p className="mb-3 font-cinzel text-[10px] uppercase tracking-[0.35em] text-gold/60 sm:text-[11px]">
                II · A world of legends
              </p>
              <h2 className="font-cinzel-decorative text-4xl leading-[1.08] text-parchment sm:text-5xl">
                Places made to be explored.
              </h2>
              <p className="mt-4 max-w-2xl font-garamond text-lg leading-relaxed text-parchment/55 sm:text-xl">
                Walk the walls of ancient strongholds, visit great cities, and see the landscapes
                that make every journey feel like part of a larger tale.
              </p>
            </div>
            <Link
              href="https://new.wotrmc.com/map/#2031/951/2.14"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-gold/30 px-4 py-2 font-cinzel text-[9px] uppercase tracking-[0.18em] text-parchment/70 transition-colors hover:border-gold/60 hover:text-gold"
            >
              <Map className="h-4 w-4" />
              View Map of Arda
              <ArrowRight className="h-3 w-3" />
            </Link>
          </header>

          <div className="grid gap-4 md:grid-cols-3">
            {LANDMARKS.map((place, index) => (
              <FadeIn key={place.name} delay={index * 0.08} y={20}>
                <figure className="group relative aspect-[4/3] overflow-hidden border border-gold/15 bg-shadow-light">
                  <Image
                    src={place.image}
                    alt={place.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-shadow/90 via-shadow/10 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="font-cinzel text-[9px] uppercase tracking-[0.25em] text-gold/70">
                      Landmark {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-1 font-cinzel-decorative text-2xl text-parchment">{place.name}</h3>
                    <p className="mt-1 font-garamond text-base italic text-parchment/60">{place.detail}</p>
                  </figcaption>
                  <span className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l border-t border-gold/0 transition-colors group-hover:border-gold/60" />
                  <span className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b border-r border-gold/0 transition-colors group-hover:border-gold/60" />
                </figure>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-y border-gold/15 bg-shadow-mid py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-10">
          <FadeIn className="mb-10 max-w-3xl sm:mb-14">
            <p className="mb-3 font-cinzel text-[10px] uppercase tracking-[0.35em] text-gold/60 sm:text-[11px]">
              III · The people behind the project
            </p>
            <h2 className="font-cinzel-decorative text-4xl leading-tight text-parchment sm:text-5xl">
              Six years of work, one shared world.
            </h2>
            <p className="mt-4 font-garamond text-lg leading-relaxed text-parchment/55 sm:text-xl">
              WOTRMC is built by people who have kept showing up for the mod, the server, and
              the community around them.
            </p>
          </FadeIn>

          <div className="grid gap-4 lg:grid-cols-2">
            <FadeIn y={20}>
              <article className="relative h-full border border-gold/20 bg-shadow p-6 sm:p-9">
                <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-gold/60" />
                <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-gold/60" />
                <div className="mb-8 flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center border border-gold/25 bg-gold/[0.06] text-gold">
                    <Crown className="h-6 w-6" strokeWidth={1.4} />
                  </div>
                  <span className="border border-gold/25 px-3 py-1.5 font-cinzel text-[9px] uppercase tracking-[0.2em] text-gold/70">
                    Main Developer
                  </span>
                </div>
                <h3 className="font-cinzel-decorative text-3xl text-parchment sm:text-4xl">TheSlayingSlayer</h3>
                <p className="mt-4 font-garamond text-lg leading-relaxed text-parchment/60">
                  The main developer behind War of the Ring MC, bringing the project forward
                  through years of work on the mod and its world.
                </p>
              </article>
            </FadeIn>

            <FadeIn delay={0.08} y={20}>
              <article className="relative h-full border border-gold/20 bg-shadow p-6 sm:p-9">
                <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-gold/60" />
                <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-gold/60" />
                <div className="mb-8 flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center border border-gold/25 bg-gold/[0.06] text-gold">
                    <UsersRound className="h-6 w-6" strokeWidth={1.4} />
                  </div>
                  <span className="border border-gold/25 px-3 py-1.5 font-cinzel text-[9px] uppercase tracking-[0.2em] text-gold/70">
                    The Staff Team
                  </span>
                </div>
                <h3 className="font-cinzel-decorative text-3xl text-parchment sm:text-4xl">A team behind the work</h3>
                <p className="mt-4 font-garamond text-lg leading-relaxed text-parchment/60">
                  Alongside TheSlayingSlayer is a dedicated team of staff who have been working
                  on the mod for more than six years. Their continued effort helps the project
                  grow and keeps the community moving forward.
                </p>
              </article>
            </FadeIn>
          </div>

          <FadeIn delay={0.12}>
            <div className="mt-4 flex flex-col gap-3 border border-gold/10 bg-gold/[0.035] p-5 sm:flex-row sm:items-center sm:gap-5 sm:px-7">
              <span className="font-cinzel-decorative text-4xl text-gold sm:text-5xl">6+</span>
              <span className="h-px w-8 bg-gold/40 sm:h-8 sm:w-px" />
              <p className="font-garamond text-base leading-relaxed text-parchment/55 sm:text-lg">
                Years of work from the developer and staff team, building and supporting War of the Ring MC.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="relative bg-shadow py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-10">
          <header className="mb-9 max-w-3xl border-b border-gold/15 pb-6 sm:mb-12 sm:pb-8">
            <p className="mb-3 font-cinzel text-[10px] uppercase tracking-[0.35em] text-gold/60 sm:text-[11px]">
              IV · Find your way
            </p>
            <h2 className="font-cinzel-decorative text-4xl leading-[1.08] text-parchment sm:text-5xl">
              Your story can take many paths.
            </h2>
            <p className="mt-4 font-garamond text-lg leading-relaxed text-parchment/55 sm:text-xl">
              Explore alone, join a people, or gather others around a cause. The world gives
              you room to choose what kind of mark you want to leave.
            </p>
          </header>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ADVENTURES.map((adventure, index) => {
              const Icon = adventure.icon
              return (
                <FadeIn key={adventure.title} delay={index * 0.06} y={20}>
                  <article className="group relative h-full border border-gold/15 bg-shadow-mid p-6 transition-colors duration-300 hover:border-gold/35 sm:p-7">
                    <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-gold/30 transition-colors group-hover:border-gold/60" />
                    <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-gold/30 transition-colors group-hover:border-gold/60" />
                    <div className="mb-5 flex h-11 w-11 items-center justify-center border border-gold/20 bg-gold/[0.05] text-gold">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-cinzel text-sm uppercase tracking-[0.14em] text-parchment">{adventure.title}</h3>
                    <p className="mt-3 font-garamond text-base leading-relaxed text-parchment/55">{adventure.description}</p>
                  </article>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-gold/15 bg-shadow-mid py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-gold-radial opacity-60" />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-7">
          <FadeIn>
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 text-gold">
              <Shield className="h-5 w-5" strokeWidth={1.4} />
            </div>
            <p className="mb-3 font-cinzel text-[10px] uppercase tracking-[0.35em] text-gold/60 sm:text-[11px]">
              V · The next chapter
            </p>
            <h2 className="font-cinzel-decorative text-4xl leading-tight text-parchment sm:text-5xl">
              Middle-earth is better with you in it.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl font-garamond text-lg leading-relaxed text-parchment/55 sm:text-xl">
              Find a place in the community, explore the map, and begin writing your part of the story.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/playnow"
                className="inline-flex items-center gap-2 border border-gold/50 bg-gold px-6 py-3 font-cinzel font-bold text-[10px] uppercase tracking-[0.18em] text-shadow transition-colors hover:bg-gold-light"
              >
                Play Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="https://new.wotrmc.com/map/#2031/951/2.14"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-gold/30 px-6 py-3 font-cinzel text-[10px] uppercase tracking-[0.18em] text-parchment/75 transition-colors hover:border-gold/60 hover:text-gold"
              >
                Map of Arda
                <Map className="h-4 w-4" />
              </Link>
              <Link
                href="https://discord.gg/wotrmc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-gold/30 px-6 py-3 font-cinzel text-[10px] uppercase tracking-[0.18em] text-parchment/75 transition-colors hover:border-gold/60 hover:text-gold"
              >
                Meet the Community
                <UsersRound className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </main>
  )
}
