'use client'

import { useEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react'

import { AnimatePresence, motion, useInView } from 'motion/react'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

import useOne from '@/assets/about30/use1.jpeg'
import useTwo from '@/assets/about30/use2.jpeg'
import useThree from '@/assets/about30/use3.jpeg'
import workOne from '@/assets/about30/use4.jpeg'
import workTwo from '@/assets/about30/use5.jpeg'
import workThree from '@/assets/about30/use6.jpeg'
import musicCover from '@/assets/about30/music-cover.png'
import eyeImage from '@/assets/about30/eye.png'
import folderFront from '@/assets/about30/folder-front.png'
import noteImage from '@/assets/about30/note.png'

/* -------------------------------------------------------------------------- */
/*  Local UI primitives (kept in this file so the block is fully standalone)  */
/* -------------------------------------------------------------------------- */

const Card = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    data-slot='card'
    className={cn(
      'bg-card text-card-foreground ring-foreground/10 flex flex-col gap-4 overflow-hidden rounded-xl py-4 text-sm ring-1',
      className
    )}
    {...props}
  />
)

const CardContent = ({ className, ...props }: ComponentProps<'div'>) => (
  <div data-slot='card-content' className={cn('px-4', className)} {...props} />
)

const Badge = ({ className, ...props }: ComponentProps<'span'>) => (
  <span
    data-slot='badge'
    className={cn(
      'bg-secondary text-secondary-foreground inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap',
      className
    )}
    {...props}
  />
)

export interface CarouselImage {
  src: string
  alt: string
}

export interface MusicPlayerData {
  coverSrc: string
  coverAlt: string
  eyeSrc: string
  artist: string
  title: string
  /** Track length in seconds. */
  durationSeconds: number
  /** Playback position (in seconds) the timer starts from. */
  initialSeconds: number
}

export interface TripFolderData {
  title: string
  badge: string
  /** Three photos that slide out of the folder. */
  photos: [string, string, string]
  photoAlt: string
  folderFrontSrc: string
}

export interface SurpriseNoteData {
  /** Messages shown one after another as the note dodges the pointer. */
  notes: string[]
  noteSrc: string
  message: string
}

export interface AboutUsPage30Props {
  /** Small italic label shown above the heading. */
  eyebrow?: string
  /** Section heading. */
  heading?: string
  /** Images shown in the profile carousel. */
  carouselImages?: CarouselImage[]
  music?: MusicPlayerData
  trip?: TripFolderData
  surprise?: SurpriseNoteData
  className?: string
}

const DEFAULT_CAROUSEL_IMAGES: CarouselImage[] = [
  {
    src: useTwo,
    alt: 'Mário Fernandes a trabalhar no computador'
  },
  {
    src: useOne,
    alt: 'Mário Fernandes na cerimónia de formatura'
  },
  {
    src: useThree,
    alt: 'Mário Fernandes em pausa com o portátil'
  }
]

const DEFAULT_MUSIC: MusicPlayerData = {
  coverSrc: musicCover,
  coverAlt: 'Capa da faixa do portfólio',
  eyeSrc: eyeImage,
  artist: 'Mário Fernandes',
  title: 'Modo foco',
  durationSeconds: 181,
  initialSeconds: 70
}

const DEFAULT_TRIP: TripFolderData = {
  title: 'Trabalho 2026',
  badge: '3 trabalhos',
  photos: [workOne, workTwo, workThree],
  photoAlt: 'Momento de trabalho no portfólio',
  folderFrontSrc: folderFront
}

const DEFAULT_SURPRISE: SurpriseNoteData = {
  notes: [
    'Pegue e descubra a surpresa',
    'Tentou outra vez? Cuidado',
    'Novato :)',
    'Não tente, não consegue',
    'Haha, cai em tudo!',
    'Ok, ok, desisto <'
  ],
  noteSrc: noteImage,
  message: 'Tenho uma surpresa para você 🙃'
}

const NOTE_POSITIONS = [
  'top-[10%] left-[12%] -rotate-[8deg]',
  'top-[4%] left-[62%] rotate-[10deg]',
  'top-[3%] left-[3%] -rotate-[6deg]',
  'top-[54%] left-[68%] rotate-[12deg]',
  'top-[45%] left-[36%] rotate-[4deg]',
  '-top-[2%] -left-[3%] -rotate-[10deg]'
]

const FOLDER_PHOTO_MOTION = [
  {
    collapsed: 'rotate-2 -translate-y-[48%]',
    hover:
      'group-hover/folder:rotate-3 group-hover/folder:-translate-y-[52%] group-hover/folder:translate-x-1 group-hover/folder:scale-90',
    expanded: '-translate-x-16 -translate-y-[4.5rem] -rotate-[10deg] scale-110'
  },
  {
    collapsed: '-translate-y-[43%]',
    hover: 'group-hover/folder:-translate-y-[47%] group-hover/folder:scale-90',
    expanded: '-translate-y-[4.5rem] scale-110'
  },
  {
    collapsed: '-rotate-2 -translate-y-[38%]',
    hover:
      'group-hover/folder:-rotate-3 group-hover/folder:-translate-y-[42%] group-hover/folder:-translate-x-1 group-hover/folder:scale-90',
    expanded: 'translate-x-16 -translate-y-16 rotate-[10deg] scale-110'
  }
]

const EQ_BAR_DELAYS = [0, 0.15, 0.3]

const formatTime = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

/** Makes a non-native element behave like a toggle button for keyboard users. */
const onToggleKey = (toggle: () => void) => (event: KeyboardEvent<HTMLElement>) => {
  if (event.target !== event.currentTarget) return

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    toggle()
  }
}

/** Fades, un-blurs and slides its children up once they scroll into view. */
const Reveal = ({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, filter: 'blur(10px)', y: 50 }}
      animate={isInView ? { opacity: 1, filter: 'blur(0px)', y: 0 } : { opacity: 0, filter: 'blur(10px)', y: 50 }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const ProfileCarousel = ({ images }: { images: CarouselImage[] }) => {
  const [index, setIndex] = useState(0)

  const goPrev = () => setIndex(prev => (prev - 1 + images.length) % images.length)
  const goNext = () => setIndex(prev => (prev + 1) % images.length)

  return (
    <div
      role='group'
      aria-roledescription='carousel'
      aria-label='Profile photos'
      className='relative row-span-2 h-[32.5rem] overflow-hidden rounded-3xl'
    >
      {images.map((image, i) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          aria-hidden={i !== index}
          loading='lazy'
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
            i === index ? 'opacity-100' : 'opacity-0'
          )}
        />
      ))}

      <div aria-hidden='true' className='dark absolute top-[3.75rem] right-12 z-10 flex gap-0.5'>
        {images.map((image, i) => (
          <span
            key={image.src}
            className={cn(
              'bg-foreground block h-0.5 w-2.5 rounded-full transition-opacity duration-300',
              i === index ? 'opacity-100' : 'opacity-50'
            )}
          />
        ))}
      </div>

      <p className='sr-only' aria-live='polite'>
        Image {index + 1} of {images.length}
      </p>

      <button
        type='button'
        onClick={goPrev}
        className='group/prev dark focus-visible:ring-ring absolute inset-y-0 left-0 flex w-1/4 items-center justify-start pl-3 outline-none focus-visible:ring-2 focus-visible:ring-inset'
      >
        <span className='from-background/30 absolute inset-0 bg-gradient-to-r to-transparent [mask-image:linear-gradient(to_right,black,transparent)] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover/prev:opacity-100 group-focus-visible/prev:opacity-100' />
        <ChevronLeftIcon className='text-foreground relative h-5 w-5 -translate-x-2 opacity-50 transition-all duration-300 group-hover/prev:translate-x-0 group-hover/prev:opacity-100 group-focus-visible/prev:translate-x-0 group-focus-visible/prev:opacity-100' />
        <span className='sr-only'>Previous image</span>
      </button>

      <button
        type='button'
        onClick={goNext}
        className='group/next dark focus-visible:ring-ring absolute inset-y-0 right-0 flex w-1/4 items-center justify-end pr-3 outline-none focus-visible:ring-2 focus-visible:ring-inset'
      >
        <span className='from-background/30 absolute inset-0 bg-gradient-to-l to-transparent [mask-image:linear-gradient(to_left,black,transparent)] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover/next:opacity-100 group-focus-visible/next:opacity-100' />
        <ChevronRightIcon className='text-foreground relative h-5 w-5 translate-x-2 opacity-50 transition-all duration-300 group-hover/next:translate-x-0 group-hover/next:opacity-100 group-focus-visible/next:translate-x-0 group-focus-visible/next:opacity-100' />
        <span className='sr-only'>Next image</span>
      </button>
    </div>
  )
}

const MusicPlayerCard = ({ music }: { music: MusicPlayerData }) => {
  const [expanded, setExpanded] = useState(true)
  const [seconds, setSeconds] = useState(music.initialSeconds)

  const { durationSeconds } = music

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(prev => (prev + 1) % (durationSeconds + 1))
    }, 1000)

    return () => clearInterval(id)
  }, [durationSeconds])

  const toggle = () => setExpanded(prev => !prev)

  return (
    <Card
      role='button'
      tabIndex={0}
      aria-expanded={expanded}
      aria-label={`${music.title} by ${music.artist}, toggle player details`}
      onClick={toggle}
      onKeyDown={onToggleKey(toggle)}
      className='ring-foreground/10 bg-muted focus-visible:ring-ring relative cursor-pointer gap-0 overflow-hidden rounded-3xl p-0 shadow-none ring-1 outline-none focus-visible:ring-2'
    >
      <div
        className={cn(
          'relative overflow-hidden transition-all duration-500',
          expanded ? 'h-32 rounded-[0_0_50%_50%/0_0_70%_70%]' : 'h-[13.75rem] rounded-b-2xl md:h-full'
        )}
      >
        <img
          src={music.coverSrc}
          alt={music.coverAlt}
          loading='lazy'
          className='absolute inset-0 h-full w-full object-cover'
        />
      </div>

      <div
        className={cn(
          'absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500',
          expanded ? 'opacity-100' : 'opacity-0'
        )}
      >
        <img
          src={music.eyeSrc}
          alt=''
          aria-hidden='true'
          loading='lazy'
          className='ring-background/40 h-8 w-8 rounded-full object-cover ring-2'
        />
      </div>

      <div
        className={cn(
          'grid transition-[grid-template-rows] duration-500',
          expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        <div className='overflow-hidden'>
          <div
            className={cn(
              'space-y-1.5 px-4 py-4 text-center transition-all duration-[3000ms]',
              expanded ? 'opacity-100 blur-none' : 'opacity-0 blur-lg'
            )}
          >
            <span aria-hidden='true' className='text-muted-foreground mx-auto flex h-3 w-fit items-center gap-0.5'>
              {EQ_BAR_DELAYS.map(delay => (
                <motion.span
                  key={delay}
                  initial={{ scaleY: 0.3 }}
                  animate={{ scaleY: [0.3, 1, 0.3] }}
                  transition={{ duration: 0.9, ease: 'easeInOut', repeat: Infinity, delay }}
                  className='h-full w-0.5 origin-center rounded-full bg-current'
                />
              ))}
            </span>
            <p className='text-muted-foreground text-xs'>{music.artist}</p>
            <p className='text-sm font-medium'>{music.title}</p>
            <div className='bg-muted-foreground/30 mx-auto h-px w-6' />
            <p className='text-muted-foreground flex items-center justify-center gap-1 text-xs tabular-nums'>
              <span className='flex'>
                {formatTime(seconds)
                  .split('')
                  .map((char, i) => (
                    <span key={i} className='relative inline-grid overflow-hidden'>
                      <AnimatePresence mode='popLayout' initial={false}>
                        <motion.span
                          key={char}
                          initial={{ y: '100%', opacity: 0 }}
                          animate={{ y: '0%', opacity: 1 }}
                          exit={{ y: '-100%', opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className='col-start-1 row-start-1'
                        >
                          {char}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  ))}
              </span>
              <span>/ {formatTime(durationSeconds)}</span>
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}

const TripFolderCard = ({ trip }: { trip: TripFolderData }) => {
  const [expanded, setExpanded] = useState(false)
  const [hovered, setHovered] = useState<number | null>(null)

  const toggle = () => setExpanded(prev => !prev)

  return (
    <Card
      role='button'
      tabIndex={0}
      aria-expanded={expanded}
      aria-label={`${trip.title}, ${trip.badge}. Toggle photo folder`}
      onClick={toggle}
      onKeyDown={onToggleKey(toggle)}
      className='ring-foreground/10 bg-muted focus-visible:ring-ring cursor-pointer justify-end gap-5 overflow-visible rounded-3xl shadow-none ring-1 outline-none focus-visible:ring-2'
    >
      <CardContent>
        <div className='group/folder relative flex aspect-video items-end justify-center'>
          <div className='border-foreground/10 bg-muted absolute bottom-0 left-1/2 z-0 h-36 w-40 -translate-x-1/2 rounded-xl border' />

          {trip.photos.map((src, i) => {
            const isHovered = expanded && hovered === i
            const isDimmed = expanded && hovered !== null && hovered !== i

            return (
              <div
                key={src}
                style={{ zIndex: isHovered ? 30 : i + 1 }}
                onMouseEnter={() => expanded && setHovered(i)}
                onMouseLeave={() => expanded && setHovered(null)}
                onClick={(event) => expanded && event.stopPropagation()}
                className={cn(
                  'absolute aspect-[290/230] h-auto w-36 overflow-hidden transition-all duration-500',
                  expanded
                    ? FOLDER_PHOTO_MOTION[i].expanded
                    : cn(FOLDER_PHOTO_MOTION[i].collapsed, FOLDER_PHOTO_MOTION[i].hover),
                  isHovered && '!scale-[1.55] shadow-[0_26px_60px_-14px_rgba(0,0,0,0.95)] ring-2 ring-white/50',
                  isDimmed && 'opacity-40 saturate-75'
                )}
              >
                <img src={src} alt={trip.photoAlt} loading='lazy' className='h-full w-full object-cover' />
                <span
                  aria-hidden='true'
                  className={cn(
                    'pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-300',
                    isHovered && 'opacity-100'
                  )}
                />
              </div>
            )
          })}

          <div
            className={cn(
              'relative z-10 origin-bottom transition-transform duration-500',
              '[transform:perspective(2000px)_rotateX(-25deg)]',
              !expanded && 'hover:[transform:perspective(3000px)_rotateX(-35deg)]',
              expanded && '[transform:perspective(4000px)_rotateX(-45deg)]'
            )}
          >
            <img src={trip.folderFrontSrc} alt='' aria-hidden='true' loading='lazy' className='w-40' />
          </div>
        </div>
      </CardContent>

      <CardContent>
        <div className='flex items-center justify-center gap-3'>
          <p className='text-foreground text-xl font-medium whitespace-nowrap xl:text-2xl'>{trip.title}</p>
          <Badge className='bg-background h-[1.625rem] rounded-sm font-light text-[#cbb8ff]'>
            {trip.badge}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}

const SurpriseNote = ({ surprise }: { surprise: SurpriseNoteData }) => {
  const [step, setStep] = useState(0)
  const text = surprise.notes[step % surprise.notes.length]
  const position = NOTE_POSITIONS[step % NOTE_POSITIONS.length]

  return (
    <div className='relative h-full'>
      <div className='bg-background absolute top-8 right-[16%] left-[16%] h-2 rounded-full' />

      <div
        onMouseEnter={() => setStep(prev => (prev + 1) % surprise.notes.length)}
        className={cn('absolute z-10 w-32 cursor-pointer transition-all duration-500', position)}
      >
        <img src={surprise.noteSrc} alt='' aria-hidden='true' loading='lazy' className='w-full' />
        {/* The paper is light in both themes, so the ink must stay dark. */}
        <p className='absolute inset-0 flex items-center justify-center px-4 text-center text-sm font-medium italic text-[#10242b]'>
          {text}
        </p>
      </div>

      <p className='text-card-foreground absolute bottom-0 left-[10%] text-2xl font-medium sm:whitespace-nowrap md:left-1/2 md:-translate-x-1/2'>
        {surprise.message}
      </p>
    </div>
  )
}

const AboutUsPage30 = ({
  eyebrow = '// About me',
  heading = 'The person behind the pixels',
  carouselImages = DEFAULT_CAROUSEL_IMAGES,
  music = DEFAULT_MUSIC,
  trip = DEFAULT_TRIP,
  surprise = DEFAULT_SURPRISE,
  className
}: AboutUsPage30Props) => {
  return (
    <section className={cn('bg-background py-8 sm:py-16 lg:py-24', className)}>
      <div className='mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:space-y-16 lg:px-8'>
        <div className='space-y-2'>
          <Reveal>
            <p className='text-lg font-medium italic text-[#915eff] sm:text-xl'>{eyebrow}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <h2 className='text-2xl font-semibold text-white sm:text-3xl lg:text-4xl'>{heading}</h2>
          </Reveal>
        </div>

        <Reveal delay={0.4} className='grid grid-cols-1 gap-6 md:grid-cols-[380px_1fr]'>
          <ProfileCarousel images={carouselImages} />

          <div className='grid gap-4 md:h-[32.5rem] lg:grid-cols-2 lg:grid-rows-2'>
            <MusicPlayerCard music={music} />

            <TripFolderCard trip={trip} />

            <Card className='ring-foreground/10 bg-muted overflow-visible rounded-3xl shadow-none ring-1 max-lg:hidden max-md:h-[17.5rem] max-md:min-h-[12.5rem] sm:col-span-2'>
              <CardContent className='h-full max-md:px-4'>
                <SurpriseNote surprise={surprise} />
              </CardContent>
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default AboutUsPage30
