import { useEffect, useId, useRef, useState } from 'react'

const collections = [
  { name: 'Dumplings', art: '🥟', characters: ['Blue Dumpling','Pink Dumpling','White Dumpling','Green Dumpling','Orange Dumpling','Purple Dumpling','Little Sleepy Dumpling','Smiley Dumpling','Choco Dumpling','Strawberry Dumpling','Football Dumpling','Glitter Dumpling','Galaxy Dumpling','Matcha Dumpling','Bubblegum Dumpling','Crystal Dumpling','Rainbow Dumpling','Golden Dumpling','Diamond Dumpling','Cosmic Dumpling'] },
  { name: 'Squishies', art: '🧸', characters: ['Butter Stick','Cheese Cube','Peanut','Puppy Paw','Football','Strawberry Squishy','Watermelon Squishy','Rainbow Ball','Blue NeeDoh','Pink NeeDoh','Glow-in-the-dark Ball','Glitter Heart','Axolotl Squishy','Capybara Squishy','Mochi Cat','Cloud Squishy','Giant NeeDoh','Golden Butter','Diamond Paw','Rainbow Galaxy Squishy'] },
  { name: 'Character Cards', art: '🎴', characters: ['Pikachu','Eevee','Squirtle','Charmander','Cinnamoroll','Kuromi','Hello Kitty','Doraemon','Rumi','Zoey','Mira','Jinu','Mew','Snorlax','Minecraft Character','Derpy','Mewtwo','Lucario','Messi','Golden Rumi'] },
]
const rarities = [
  { name: 'Normal', color: '#357868', bg: '#e7f3ec', icon: '●', count: 10 },
  { name: 'Raro', color: '#315e9b', bg: '#e8f0fd', icon: '◆', count: 6 },
  { name: 'Épico', color: '#7147a4', bg: '#f1eafb', icon: '✦', count: 3 },
  { name: 'Legendario', color: '#8a5218', bg: '#fff0d7', icon: '★', count: 1 },
]
const tierOf = (index: number) => index < 10 ? 0 : index < 16 ? 1 : index < 19 ? 2 : 3
const presets = [
  { name: 'Silencio', help: 'Nada de hablar', limit: 30 },
  { name: 'Individual', help: 'Solo susurros', limit: 45 },
  { name: 'En parejas', help: 'Voz de conversación', limit: 65 },
]
const backgrounds = [
  { name: 'Lavanda', color: '#eee8fa', light: '#faf7ff', dark: '#ded1f0' },
  { name: 'Menta', color: '#e2f0e7', light: '#f4fbf5', dark: '#cde3d7' },
  { name: 'Durazno', color: '#f7e8de', light: '#fff7ef', dark: '#edd7c9' },
  { name: 'Nube', color: '#e7eef9', light: '#f4f9ff', dark: '#d2e1f4' },
]
const paths: Record<string, string> = {
  sound: 'M3 9v6h4l5 4V5L7 9H3m13 0a4 4 0 0 1 0 6m2.8-9a8 8 0 0 1 0 12',
  mute: 'M3 9v6h4l5 4V5L7 9H3m13 1 5 5m0-5-5 5',
  expand: 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
  shrink: 'M4 9h5V4m11 5h-5V4M4 15h5v5m11-5h-5v5',
  gear: 'M10 3h4l.6 2.5 2 .9L19 5.5l2 3.5-1.8 1.8v2.4L21 15l-2 3.5-2.4-.9-2 .9L14 21h-4l-.6-2.5-2-.9-2.4.9L3 15l1.8-1.8v-2.4L3 9l2-3.5 2.4.9 2-.9L10 3Zm5 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  clock: 'M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  reset: 'M3 11a9 9 0 1 1 2 7m-2-7V5m0 6h6',
  play: 'm9 5 11 7-11 7z',
  pause: 'M9 5v14m6-14v14',
  mic: 'M9 6a3 3 0 1 1 6 0v6a3 3 0 1 1-6 0V6Zm-4 5v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6',
  noMic: 'm3 3 18 18M9 9v3a3 3 0 0 0 5 2m1-4V6a3 3 0 0 0-5.5-1.6M5 11v1a7 7 0 0 0 12 5m2-6v1m-7 7v3m-3 0h6',
  plus: 'M12 5v14M5 12h14', minus: 'M5 12h14',
  spark: 'M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z',
  lock: 'M6 10h12v11H6zM9 10V7a3 3 0 0 1 6 0v3m-3 4v3',
  close: 'm6 6 12 12M18 6 6 18', arrow: 'm9 5 7 7-7 7',
  gift: 'M4 10h16v11H4zm-1-5h18v5H3zm9 0v16m0-16C9 5 6 5 6 3s4-2 6 2Zm0 0c3 0 6 0 6-2s-4-2-6 2Z',
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function Logo() {
  return <svg aria-hidden="true" viewBox="0 0 46 46" className="size-11"><rect width="46" height="46" rx="14" fill="#e9def6"/><path d="M9 29c0-3 3-5 5-8 2-5 5-8 9-8s7 3 9 8c2 3 5 5 5 8 0 6-28 6-28 0Z" fill="#fff7ed" stroke="#6d4c9a" strokeWidth="1.6"/><path d="M17 21c2-1 2-4 3-5m2 5c2-2 2-5 2-6m3 6c1-2 0-4 0-5" stroke="#b59ad5" strokeWidth="1.4" strokeLinecap="round"/><circle cx="19" cy="27" r="1.2" fill="#493365"/><circle cx="27" cy="27" r="1.2" fill="#493365"/><path d="M21.5 28.5q1.5 2 3 0" fill="none" stroke="#493365" strokeLinecap="round"/><path d="M34 8v7m-3.5-3.5h7" stroke="#9672c2" strokeLinecap="round" strokeWidth="1.5"/></svg>
}

function BoxArt({ ready, cracked, sad }: { ready: boolean; cracked: boolean; sad: boolean }) {
  const id = useId()
  const fill = (key: string) => `url(#${id}${key})`
  return <svg aria-hidden="true" viewBox="0 0 620 320" className="h-full w-full overflow-visible">
    <defs>
      <radialGradient id={`${id}a`}><stop stopColor="#fffdfc"/><stop offset="1" stopColor="#fffdfc" stopOpacity="0"/></radialGradient>
      <linearGradient id={`${id}f`} x2=".95" y2="1"><stop stopColor="#dec8ff"/><stop offset=".56" stopColor="#bc9be9"/><stop offset="1" stopColor="#a280d0"/></linearGradient>
      <linearGradient id={`${id}s`} x2=".95" y2="1"><stop stopColor="#b593e0"/><stop offset="1" stopColor="#8969bb"/></linearGradient>
      <linearGradient id={`${id}t`} x2="0" y2="1"><stop stopColor="#f6eaff"/><stop offset="1" stopColor="#d5b9f5"/></linearGradient>
      <linearGradient id={`${id}r`} x2=".8" y2="1"><stop stopColor="#ffe5a9"/><stop offset="1" stopColor="#eab56c"/></linearGradient>
      <pattern id={`${id}p`} width="23" height="23" patternTransform="rotate(-11)" patternUnits="userSpaceOnUse"><path d="M11 7v8m-4-4h8" stroke="#faf2ff" strokeOpacity=".32" strokeWidth="1.4"/></pattern>
    </defs>
    <ellipse cx="310" cy="155" rx="233" ry="157" fill={fill('a')}/>
    <circle cx="310" cy="155" r="122" fill="none" stroke="#fff" strokeOpacity=".62" strokeDasharray="2 7"/>
    <circle cx="310" cy="155" r="146" fill="none" stroke="#fff" strokeOpacity=".56"/>
    <ellipse cx="314" cy="279" rx="158" ry="22" fill="#ac91ce" opacity=".15"/>
    <ellipse cx="314" cy="278" rx="94" ry="10" fill="#9474bc" opacity=".2"/>
    <g fill="none" strokeWidth="2">
      <path d="M145 260q-2-29-28-52m27 47q-14-10-28-4m28 4q7-14 1-26M474 264q9-36 34-53m-31 43q15-11 30-8m-28 6q0-15 8-28" stroke="#b4a2cb"/>
      <path d="M131 238q-23 0-24-14 16-1 24 14Zm-5-14q-18-3-20-17 13 2 20 17Zm21 22q-6-18 4-25 6 13-4 25Zm-3 11q-20 5-29-5 14-8 29 5Zm342-15q15-3 21-16-16 1-21 16Zm11-17q15-3 21-17-15 3-21 17Zm-18 22q-2-17 9-25 3 13-9 25Zm0 8q20 4 30-9-17-4-30 9Z" fill="#d7c8e7" stroke="none"/>
    </g>
    <g className="motion-safe:animate-[drift_5s_ease-in-out_infinite]">
      <path d="M154 96q0 17-17 17 17 0 17 17 0-17 17-17-17 0-17-17ZM468 78q0 13-13 13 13 0 13 13 0-13 13-13-13 0-13-13ZM489 165q0 9-9 9 9 0 9 9 0-9 9-9-9 0-9-9Z" fill="#b39ad1"/>
      <path d="M194 57q0 9-9 9 9 0 9 9 0-9 9-9-9 0-9-9Zm246 77q0 9-9 9 9 0 9 9 0-9 9-9-9 0-9-9ZM122 173q0 8-8 8 8 0 8 8 0-8 8-8-8 0-8-8Z" fill="#e8bc7d"/>
      <circle cx="180" cy="155" r="3" fill="#bda8d7"/><circle cx="434" cy="56" r="3" fill="#cdb9e5"/><circle cx="502" cy="126" r="3" fill="#dec691"/><circle cx="105" cy="133" r="2.5" fill="#c6b0de"/>
    </g>
    <g className={`origin-center ${cracked ? 'motion-safe:animate-[rattle_.48s_ease-in-out_infinite]' : ready ? 'motion-safe:animate-[drift_2s_ease-in-out_infinite]' : 'motion-safe:animate-[drift_6s_ease-in-out_infinite]'}`} strokeLinejoin="round">
      <path d="M211 152 321 173 413 137 408 233q0 6-6 9l-79 34q-6 3-13 1l-90-20q-6-2-6-9Z" fill={fill('f')} stroke="#8c71ba" strokeWidth="2"/>
      <path d="m319 174 94-37-5 96q0 6-6 9l-79 34q-3 1-5 1Z" fill={fill('s')}/>
      <path d="M215 168l104 24 93-39-1 13-92 39-104-26Z" fill="#674793" opacity=".22"/>
      <path d="m217 179 102 24 91-37-3 67q0 6-6 8l-79 34q-5 2-11 1l-89-20q-6-1-6-8Z" fill={fill('p')}/>
      <path d="m266 170 24 5v97l-24-5Zm93-10 21-8-2 100-21 9Z" fill={fill('r')} stroke="#c8986c" strokeWidth="1"/>
      <g transform={cracked ? 'translate(0 -13) rotate(-4 310 133)' : undefined}>
        <path d="m198 133 104-40q6-2 14 0l103 25q6 2 6 8l-1 26q0 5-6 8l-96 40q-6 2-13 1l-105-24q-7-2-7-9l-2-27q0-5 3-8Z" fill={fill('f')} stroke="#9071b9" strokeWidth="2"/>
        <path d="m318 164 106-42v30q0 5-6 8l-96 40-5 1Z" fill={fill('s')}/>
        <path d="m199 133 103-40q6-2 14 0l103 25q8 2 3 6l-101 43q-6 2-13 1l-108-25q-8-3-1-10Z" fill={fill('t')} stroke="#9477bd" strokeWidth="1.6"/>
        <path d="m247 114 25-9 109 28-22 10Zm17 44 98-53 23 6-94 53Z" fill={fill('r')} stroke="#d7a471" strokeWidth="1"/>
        <path d="m264 158 27 6v33l-26-6Zm95-6 22-9v32l-22 9Z" fill={fill('r')} stroke="#c59168" strokeWidth="1"/>
        <path d="M310 125c-13 9-22 16-27 33l-8-8-11 1c8-14 19-23 36-29m14 0c20-2 39 4 51 15l-10 2-2 9c-12-13-27-19-42-20" fill={fill('r')} stroke="#c28b63" strokeWidth="1.5"/>
        <path d="M309 121c-23 8-55 1-58-17-2-11 8-18 19-16 16 3 30 19 39 33Zm3-1c7-20 26-39 42-38 12 1 19 11 14 21-7 15-35 22-56 17Z" fill={fill('r')} stroke="#be895e" strokeWidth="1.7"/>
        <path d="M301 119c-19 3-38-3-38-11-1-9 17-6 38 11Zm18-1c14-16 34-24 37-15 3 7-20 15-37 15Z" fill="#ca925d" opacity=".69"/>
        <path d="M300 121q2-10 11-10 10 0 12 10-2 11-13 11-9 0-10-11Z" fill={fill('r')} stroke="#bb855b" strokeWidth="1.7"/>
      </g>
      <path d="M270 216q8-7 16 2v20q-8 12-16-1Z" fill="#fff1d2" stroke="#ba906d" strokeWidth="1.2"/>
      <path d="M278 220q0 7-6 7 6 0 6 7 0-7 6-7-6 0-6-7Z" fill="#8864b6"/>
      <g stroke="#534078" strokeWidth="2.4" strokeLinecap="round" fill="none"><path d={sad ? 'm237 215 3 3m9 1 3-2m-10 11q3-4 6 0' : 'M237 216v3m13 0v3m-9 1q2 4 5 1'}/></g>
      <path d="m231 222 4 1m18 3 4 1" stroke="#efb1c6" strokeWidth="3" strokeLinecap="round"/>
    </g>
  </svg>
}

const dumplingColors = ['#a7cafa','#f5aabf','#fff7e8','#b6dfb5','#ffd09b','#cab3ee','#d7caf7','#ffe091','#ce9a86','#fa9bb3','#ceab8d','#f3bbe7','#8d88ce','#adc786','#ffaed5','#aee6f0','#f2a8cc','#f8cd71','#b4e5f8','#8c79cc']
const squishyArt = ['🧈','🧀','🥜','🐾','⚽','🍓','🍉','🌈','🔵','🩷','🟢','💖','🦎','🐹','🐱','☁️','🔮','🧈','💎','🌌']
const cardArt = ['⚡','🦊','🐢','🔥','☁️','🖤','🎀','🔔','🎤','🎧','🎶','🎵','🌸','💤','🟩','🐯','🔮','🐺','⚽','👑']

function PrizeArt({ collection, index, locked = false, dance = false }: { collection: number; index: number; locked?: boolean; dance?: boolean }) {
  const id = useId()
  const color = locked ? '#e8e0ef' : dumplingColors[index]
  return <svg aria-hidden="true" viewBox="0 0 160 118" className={`h-full w-full ${dance ? 'motion-safe:animate-[dance_1.7s_ease-in-out_infinite]' : ''}`}>
    <defs><linearGradient id={id} x2=".35" y2="1"><stop stopColor="#fff8f3"/><stop offset=".6" stopColor={color}/><stop offset="1" stopColor={color}/></linearGradient></defs>
    <ellipse cx="80" cy="102" rx="51" ry="7" fill="#4d3266" opacity=".1"/>
    {collection === 0 || locked ? <g>
      {!locked && <g fill="none" stroke={color} strokeWidth="7" strokeLinecap="round"><path d="M34 77Q17 76 13 63"/><path className={dance ? 'origin-[122px_75px] motion-safe:animate-[wave_.65s_ease-in-out_infinite_alternate]' : ''} d="M124 77q19-4 20-20"/></g>}
      <path d="M27 80c1-13 14-19 21-33C56 30 64 17 80 17c18 0 25 14 33 30 7 14 20 20 21 33 2 17-25 21-54 21s-55-4-53-21Z" fill={`url(#${id})`} stroke={locked ? '#d7cce4' : '#5a426b'} strokeWidth="2.2"/>
      <path d="M53 54c12-5 9-19 19-27m-8 28c13-7 9-21 17-29m-6 28c11-6 12-19 14-26m-4 26c10-4 12-10 12-17m-2 19c8-3 10-7 11-11" fill="none" stroke={locked ? '#d7cce4' : '#725789'} strokeOpacity=".55" strokeWidth="2.5" strokeLinecap="round"/>
      {!locked && <>
        <ellipse cx="54" cy="77" rx="8" ry="4.5" fill="#f092aa"/><ellipse cx="106" cy="77" rx="8" ry="4.5" fill="#f092aa"/>
        <path d={index === 6 ? 'M61 70q4 5 8 0m22 0q4 5 8 0' : 'M65 67v4m30-4v4'} stroke="#38274d" strokeWidth="4.5" strokeLinecap="round" fill="none"/>
        <path d="M75 76q5 7 10 0" stroke="#38274d" strokeWidth="2.4" strokeLinecap="round" fill="none"/>
        {index >= 11 && <g fill="#fff8e3"><path d="M112 31q0 9-9 9 9 0 9 9 0-9 9-9-9 0-9-9Zm-63 23q0 6-6 6 6 0 6 6 0-6 6-6-6 0-6-6Z"/><circle cx="99" cy="55" r="2.6"/><circle cx="119" cy="67" r="2.5"/></g>}
        {index === 9 && <g><path d="M75 23q-9-11-18-7 0 9 18 11m1-2q5-13 17-13 1 9-17 15" fill="#689d64"/><path d="M65 33l2 3m26 2 2 3m-41 7 2 3" stroke="#fff1b5" strokeWidth="2.8" strokeLinecap="round"/></g>}
        {index === 10 && <path d="m79 26 7 6-3 9h-9l-3-9z" fill="#634a5b" stroke="#fff5d8" strokeWidth="2"/>}
        {index === 16 && <path d="M39 84q40 16 82 0" stroke="#fcce75" strokeWidth="4" fill="none" />}
        {index >= 17 && <path d="m72 16 8-8 8 8-8 9z" fill={index === 17 ? '#ffe799' : '#d5fbff'} stroke="#8e6ead" strokeWidth="1.4"/>}
      </>}
    </g> : <>
      {collection === 2 ? <g transform="rotate(-7 80 62)"><rect x="46" y="16" width="69" height="88" rx="12" fill={`url(#${id})`} stroke="#735995" strokeWidth="2.5"/><rect x="52" y="22" width="57" height="64" rx="8" fill="#fff8ed" opacity=".7"/><path d="M66 94h28" stroke="#735995" strokeWidth="2" strokeLinecap="round"/></g> : <path d="M34 72c0-27 19-49 46-49s46 22 46 49c0 20-18 29-46 29s-46-9-46-29Z" fill={`url(#${id})`} stroke="#9073ac" strokeWidth="2.5"/>}
      <text x="80" y={collection === 2 ? 65 : 77} textAnchor="middle" fontSize={collection === 2 ? 30 : 45}>{(collection === 1 ? squishyArt : cardArt)[index]}</text>
    </>}
  </svg>
}

const card = 'rounded-[26px] border border-[#eae3ef] bg-white shadow-[0_3px_0_#ece5ef66]'
const softButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#e9e0f0] bg-white px-3 font-bold text-[#594568] transition hover:bg-[#f4edf8] disabled:cursor-not-allowed disabled:text-[#796b85]'
const primary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#286653] px-4 font-bold text-white shadow-[0_3px_0_#1f4e40] transition hover:bg-[#205846] active:translate-y-0.5 active:shadow-none'

type Preferences = { active: number; bg: number; muted: boolean; preset: number; meter: boolean; penalty: 'add' | 'reset'; owned: Record<string, number> }
const defaults: Preferences = { active: 0, bg: 0, muted: false, preset: 0, meter: true, penalty: 'add', owned: {} }
function load(): Preferences {
  try { return { ...defaults, ...JSON.parse(localStorage.getItem('caja-calma-v1') || '{}') } } catch { return defaults }
}

export default function App() {
  const [prefs, setPrefs] = useState(load)
  const change = <K extends keyof Preferences,>(key: K, value: Preferences[K]) => setPrefs(p => ({ ...p, [key]: value }))
  useEffect(() => { try { localStorage.setItem('caja-calma-v1', JSON.stringify(prefs)) } catch { /* storage unavailable */ } }, [prefs])
  const [duration, setDuration] = useState(600)
  const [seconds, setSeconds] = useState(600)
  const [running, setRunning] = useState(false)
  const [deadline, setDeadline] = useState(0)
  const [projection, setProjection] = useState(false)
  const [finish, setFinish] = useState(false)
  const [step, setStep] = useState(0)
  const [reward, setReward] = useState<{ collection: number; index: number; count: number } | null>(null)
  const [modal, setModal] = useState<'settings' | 'reset' | 'confirm' | 'reveal' | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const library = useRef<HTMLElement>(null)
  const [mic, setMic] = useState(false)
  const [micBusy, setMicBusy] = useState(false)
  const [micError, setMicError] = useState('')
  const [volume, setVolume] = useState(0)
  const [baseline, setBaseline] = useState(0)
  const [calibrating, setCalibrating] = useState(false)
  const [notice, setNotice] = useState('')
  const audio = useRef<AudioContext | null>(null)
  const input = useRef<{ context: AudioContext; stream: MediaStream; analyser: AnalyserNode } | null>(null)
  const loudSince = useRef(0)
  const cooldown = useRef(0)
  const alive = useRef(true)
  const threshold = presets[prefs.preset].limit
  const theme = backgrounds[prefs.bg]
  const ownedHere = collections[prefs.active].characters.filter((_, i) => prefs.owned[`${prefs.active}-${i}`]).length
  const prizeTier = reward ? tiers(reward.index) : rarities[0]
  function tiers(index: number) { return rarities[tierOf(index)] }

  function chime(rank: number) {
    if (prefs.muted) return
    try {
      const context = audio.current ??= new AudioContext()
      void context.resume().catch(() => {})
      const notes = [[523, 659], [523, 659, 784], [392, 523, 659, 784, 1047], [262, 392, 523, 659, 784, 1047, 1319]][rank]
      notes.forEach((hz, i) => {
        const at = context.currentTime + i * .095
        const tone = context.createOscillator(), gain = context.createGain()
        tone.type = i % 2 ? 'triangle' : 'sine'; tone.frequency.value = hz
        gain.gain.setValueAtTime(.001, at); gain.gain.exponentialRampToValueAtTime(.09, at + .04)
        gain.gain.exponentialRampToValueAtTime(.001, at + .38 + rank * .07)
        tone.connect(gain).connect(context.destination); tone.start(at); tone.stop(at + .4 + rank * .07)
      })
    } catch { /* audio optional */ }
  }

  useEffect(() => {
    if (!running) return
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      setSeconds(left)
      if (!left) { setRunning(false); setFinish(true); setNotice('') }
    }
    tick()
    const interval = window.setInterval(tick, 150)
    return () => window.clearInterval(interval)
  }, [running, deadline])

  useEffect(() => {
    const el = dialog.current
    if (modal && !el?.open) el?.showModal()
    if (!modal && el?.open) el.close()
  }, [modal])

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      if (input.current) {
        input.current.stream.getTracks().forEach(track => track.stop())
        void input.current.context.close()
        input.current = null
      }
      if (audio.current) { void audio.current.close(); audio.current = null }
    }
  }, [])

  useEffect(() => {
    if (!notice) return
    const timeout = setTimeout(() => setNotice(''), 6500)
    return () => clearTimeout(timeout)
  }, [notice])

  useEffect(() => {
    if (!mic || !input.current) return
    const samples = new Float32Array(input.current.analyser.fftSize)
    let smoothed = 0
    const timer = window.setInterval(() => {
      const source = input.current
      if (!source) return
      source.analyser.getFloatTimeDomainData(samples)
      const rms = Math.sqrt(samples.reduce((sum, value) => sum + value * value, 0) / samples.length)
      smoothed = .63 * smoothed + .37 * rms
      const value = Math.min(100, Math.round(Math.max(0, smoothed - baseline) * 630))
      setVolume(value)
      const now = Date.now()
      if (!running || calibrating || value <= threshold) { loudSince.current = 0; return }
      if (!loudSince.current) loudSince.current = now
      if (now - loudSince.current < 1600 || now < cooldown.current) return
      cooldown.current = now + 10000
      loudSince.current = 0
      if (prefs.penalty === 'add') {
        setDeadline(previous => previous + 60000)
        setNotice('Mucho ruido: añadimos 1 minuto.')
      } else {
        setDeadline(now + duration * 1000)
        setNotice('Mucho ruido: reiniciamos el tiempo.')
      }
    }, 100)
    return () => window.clearInterval(timer)
  }, [mic, running, baseline, calibrating, threshold, prefs.penalty, duration])

  async function toggleMic() {
    setMicError('')
    if (mic) {
      input.current?.stream.getTracks().forEach(track => track.stop())
      void input.current?.context.close()
      input.current = null
      setMic(false); setVolume(0); setBaseline(0); setCalibrating(false); setNotice('')
      return
    }
    if (!navigator.mediaDevices?.getUserMedia) { setMicError('El micrófono no está disponible aquí. Puedes seguir en modo manual.'); return }
    setMicBusy(true)
    let stream: MediaStream | undefined
    let context: AudioContext | undefined
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { autoGainControl: false, echoCancellation: false, noiseSuppression: false } })
      if (!alive.current) { stream.getTracks().forEach(track => track.stop()); return }
      context = new AudioContext()
      await context.resume()
      if (!alive.current) { stream.getTracks().forEach(track => track.stop()); void context.close(); return }
      const analyser = context.createAnalyser()
      analyser.fftSize = 1024
      context.createMediaStreamSource(stream).connect(analyser)
      input.current = { stream, context, analyser }
      setMic(true)
    } catch {
      stream?.getTracks().forEach(track => track.stop())
      if (context) void context.close()
      if (alive.current) setMicError('No se pudo activar el micrófono. Revisa los permisos o sigue en modo manual.')
    } finally { if (alive.current) setMicBusy(false) }
  }

  async function calibrate() {
    const source = input.current
    if (!source) return
    setCalibrating(true)
    const data = new Float32Array(source.analyser.fftSize)
    let sum = 0
    for (let i = 0; i < 20; i++) {
      await new Promise(resolve => window.setTimeout(resolve, 100))
      if (input.current !== source) return
      source.analyser.getFloatTimeDomainData(data)
      sum += Math.sqrt(data.reduce((total, value) => total + value * value, 0) / data.length)
    }
    setBaseline(Math.min(.10, sum / 20))
    setCalibrating(false)
  }

  function toggleTimer() {
    if (finish) return
    if (running) {
      setSeconds(Math.max(1, Math.ceil((deadline - Date.now()) / 1000)))
      setRunning(false); loudSince.current = 0
    } else { setDeadline(Date.now() + seconds * 1000); setRunning(true) }
  }

  function adjust(delta: number) {
    if (finish) return
    const next = Math.min(7200, Math.max(30, duration + delta))
    const diff = next - duration
    setDuration(next)
    if (running) setDeadline(previous => Math.max(Date.now() + 1000, previous + diff * 1000))
    setSeconds(previous => Math.max(1, previous + diff))
  }

  function reset() {
    setSeconds(duration); setRunning(false); setFinish(false); setStep(0); setReward(null); setModal(null); setNotice('')
    loudSince.current = 0; cooldown.current = 0
  }

  function strike() {
    if (!finish || reward) return
    if (!step) { setStep(1); chime(0); return }
    const roll = Math.random()
    const rank = roll < .65 ? 0 : roll < .89 ? 1 : roll < .98 ? 2 : 3
    const index = [0, 10, 16, 19][rank] + Math.floor(Math.random() * rarities[rank].count)
    const key = `${prefs.active}-${index}`
    const count = (prefs.owned[key] ?? 0) + 1
    setPrefs(p => ({ ...p, owned: { ...p.owned, [key]: count } }))
    setReward({ index, count, collection: prefs.active })
    setModal('reveal'); chime(rank)
  }

  const digits = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
  const progress = Math.min(100, Math.round(seconds / duration * 100))
  const volumeBar = <div role="meter" aria-label="Volumen ambiente" aria-valuemin={0} aria-valuemax={100} aria-valuenow={volume} className="relative h-2.5 rounded-full bg-[#eeeaf2]">
    <div className={`h-full rounded-full transition-[width] ${volume > threshold ? 'bg-[#ae513b]' : 'bg-[#579b7f]'}`} style={{ width: `${volume}%` }} />
    <div title={`Límite ${threshold}%`} className="absolute -top-1 h-[18px] w-0.5 rounded-full bg-[#71568b]" style={{ left: `${threshold}%` }} />
  </div>

  return <div className="min-h-screen bg-[#fbf9f6] text-[#30233c]">
    {!projection && <header className="border-b border-[#ece5ed] bg-[#fffdfb]">
      <div className="mx-auto flex min-h-[76px] max-w-[1320px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-2 sm:px-8">
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })} className="flex min-h-11 items-center gap-3 text-left"><Logo/><span><span className="block font-display text-[21px] leading-tight font-extrabold tracking-tight">Caja Calma<span className="text-[#815ca9]">.</span></span><span className="block text-sm font-semibold text-[#65566e]">Un ratito de calma, una sorpresa</span></span></button>
        <nav aria-label="Navegación principal" className="flex items-center gap-1 sm:gap-2">
          <button className="flex min-h-11 items-center gap-2 rounded-xl bg-[#f0e8f7] px-3 text-sm font-extrabold text-[#66438d]" aria-current="page" onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}><Icon name="clock" size={17}/> <span>Aula</span></button>
          <button className="flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-bold text-[#5e5068] hover:bg-[#f3edf6]" onClick={() => { library.current?.scrollIntoView(); library.current?.focus({ preventScroll: true }) }}><Icon name="grid" size={17}/> <span>Colección</span></button>
        </nav>
        <div className="flex items-center gap-2">
          <button className={`${softButton} w-11 px-0`} aria-label={prefs.muted ? 'Activar sonidos' : 'Silenciar efectos'} aria-pressed={prefs.muted} title={prefs.muted ? 'Activar sonidos' : 'Silenciar efectos'} onClick={() => change('muted', !prefs.muted)}><Icon name={prefs.muted ? 'mute' : 'sound'}/></button>
          <button className={`${softButton} w-11 px-0`} aria-label="Modo grande" title="Modo grande" onClick={() => setProjection(true)}><Icon name="expand"/></button>
          <button className={`${softButton} w-11 px-0`} aria-label="Ajustes" title="Ajustes" onClick={() => setModal('settings')}><Icon name="gear"/></button>
        </div>
      </div>
    </header>}

    <main className={`mx-auto max-w-[1320px] px-4 pb-9 sm:px-8 ${projection ? 'flex min-h-screen flex-col justify-center py-8' : 'pt-8 sm:pt-9'}`}>
      {!projection && <div className="mb-6">
        <div className="mb-2 flex items-center gap-2 text-sm font-extrabold tracking-[.13em] text-[#72508f] uppercase"><Icon name="spark" size={15}/> El rincón de la calma</div>
        <h1 className="font-display text-[35px] leading-[1.1] font-extrabold tracking-[-.04em] sm:text-[47px]">La caja misteriosa</h1>
        <p className="mt-2 text-[16px] font-semibold text-[#65566e]">Un reto de calma en equipo. Cuando termine el tiempo, ¡habrá una sorpresa!</p>
      </div>}
      {projection && <button className={`${softButton} fixed top-3 right-3 z-10 w-11 px-0`} aria-label="Salir del modo grande" title="Salir del modo grande" onClick={() => setProjection(false)}><Icon name="shrink"/></button>}

      <div className={`grid items-stretch gap-5 ${projection ? 'lg:grid-cols-[1.65fr_1fr]' : 'lg:grid-cols-[minmax(0,1.78fr)_minmax(340px,1fr)]'}`}>
        <section aria-label="Caja sorpresa" className={`relative isolate flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-[#e5d9ee] ${projection ? 'min-h-[370px] lg:min-h-[565px]' : 'min-h-[370px] sm:min-h-[425px]'}`} style={{ background: `radial-gradient(ellipse at 50% 47%, ${theme.light} 0%, ${theme.color} 69%, ${theme.dark} 130%)` }}>
          {!projection && <div className="relative z-10 flex flex-wrap justify-between gap-2 px-4 pt-4 sm:px-5 sm:pt-5">
            <span className="inline-flex min-h-8 items-center gap-2 rounded-full border border-white bg-[#fffcffd9] px-3 text-sm font-extrabold text-[#634386]"><Icon name="gift" size={15}/> {collections[prefs.active].name}</span>
            <span className="inline-flex min-h-8 items-center gap-2 rounded-full border border-white bg-[#fffcffd9] px-3 text-sm font-bold text-[#523d65]"><span className={`size-2 rounded-full ${notice ? 'bg-[#a94d42]' : running || finish ? 'bg-[#418568]' : 'bg-[#977bb1]'}`}/>{reward ? 'Sorpresa encontrada' : finish ? 'Lista para abrir' : running ? 'Reto en marcha' : 'En espera'}</span>
          </div>}
          <div className={`relative mx-auto flex w-full flex-1 items-center justify-center ${projection ? 'min-h-[310px]' : 'min-h-[225px]'}`}>
            {reward ? <div className="h-[210px] w-[280px] sm:h-[260px] sm:w-[350px]"><PrizeArt collection={reward.collection} index={reward.index} dance/></div> :
              <div className={`absolute inset-x-0 inset-y-[-10px] ${projection ? 'mx-auto max-w-[800px]' : ''}`}><BoxArt ready={finish} cracked={step > 0} sad={!!notice}/></div>}
            {finish && !reward && <button onClick={strike} aria-label={step ? 'Dar el segundo golpe y abrir la caja' : 'Dar el primer golpe a la caja'} className="absolute inset-3 z-10 cursor-pointer rounded-2xl"/>}
          </div>
          <div className="relative z-10 px-4 pb-6 text-center sm:pb-7" aria-live="polite">
            <h2 className="font-display text-[22px] leading-tight font-extrabold tracking-tight text-[#443053] sm:text-[25px]">{reward ? collections[reward.collection].characters[reward.index] : step ? '¡Un golpe más!' : finish ? '¡Hora de abrir la caja!' : '¿Qué habrá dentro?'}</h2>
            <p className="mt-1.5 text-sm font-semibold text-[#5e4b6c] sm:text-[15px]">{reward ? `${prizeTier.name} · Guardado en tu colección` : step ? 'Vuelve a pulsar la caja para abrirla.' : finish ? 'Haz doble clic o pulsa la caja dos veces.' : 'La caja se desbloquea cuando acaba el tiempo.'}</p>
          </div>
          {notice && <div role="alert" className="absolute inset-x-3 top-1/2 z-20 -translate-y-1/2 rounded-2xl border-2 border-[#b96757] bg-[#fff1eb] px-4 py-5 text-center text-[#7c3027] shadow-lg"><p className="font-display text-2xl font-extrabold sm:text-3xl">{notice}</p><p className="mt-1 font-semibold">Bajemos la voz para volver a la calma.</p></div>}
        </section>

        <section aria-label="Temporizador del aula" className={`${card} flex min-w-0 flex-col p-4 sm:p-6 ${projection ? 'justify-center' : ''}`}>
          {!projection && <div className="flex items-center gap-3"><div className="grid size-11 shrink-0 place-items-center rounded-[13px] bg-[#eee7f7] text-[#704b91]"><Icon name="clock" size={22}/></div><div><h2 className="font-display text-[21px] leading-tight font-extrabold tracking-tight">Temporizador</h2><p className="text-sm font-semibold text-[#6e6076]">Tiempo de calma</p></div></div>}
          <div className="mt-4 rounded-[20px] border border-[#eee7f1] bg-[#faf7fc] p-3 sm:p-4">
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <div role="timer" aria-label={`Tiempo restante ${Math.floor(seconds / 60)} minutos ${seconds % 60} segundos`} className={`font-display font-extrabold leading-none tracking-[-.07em] whitespace-nowrap tabular-nums ${projection ? 'text-[clamp(3rem,7vw,7rem)]' : 'text-[clamp(3rem,10vw,4.4rem)]'}`}>{digits}</div>
              {!projection && <div className="ml-2 flex flex-col gap-1">
                <button className={`${softButton} w-11 px-0`} aria-label="Añadir 30 segundos" title="Añadir 30 segundos" disabled={finish || duration >= 7200} onClick={() => adjust(30)}><Icon name="plus" size={17}/></button>
                <button className={`${softButton} w-11 px-0`} aria-label="Restar 30 segundos" title="Restar 30 segundos" disabled={finish || duration <= 30} onClick={() => adjust(-30)}><Icon name="minus" size={17}/></button>
              </div>}
            </div>
            {!projection && <div className="mt-3 px-1"><div className="h-2 overflow-hidden rounded-full bg-[#e9e0f0]"><div style={{ width: `${progress}%` }} className="h-full rounded-full bg-[#aa8ac9] transition-[width] duration-300"/></div><div className="mt-2 flex justify-between gap-2 text-sm font-bold text-[#65536f]"><span>{finish ? 'Reto completado' : 'Tiempo restante'}</span><span>{progress}%</span></div></div>}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {(!finish || reward) && <button className={`${primary} flex-1 whitespace-nowrap`} onClick={reward ? reset : toggleTimer}><Icon name={running ? 'pause' : 'play'} size={17}/>{reward ? 'Preparar siguiente caja' : running ? 'Pausar' : seconds === duration ? 'Iniciar' : 'Continuar'}</button>}
            {finish && !reward && <button className={`${primary} flex-1`} onClick={strike}><Icon name="gift" size={17}/>{step ? 'Segundo golpe' : 'Primer golpe'}</button>}
            <button className={softButton} onClick={() => setModal('reset')}><Icon name="reset" size={17}/> Reiniciar</button>
          </div>
          {!projection && <div className="mt-auto pt-4">
            <button onClick={() => setModal('settings')} className="flex min-h-11 w-full items-center gap-2 rounded-xl border border-[#e7eee8] bg-[#f2f7f2] px-3 text-left text-sm font-extrabold text-[#355f50] hover:bg-[#e8f2eb]"><Icon name={mic ? 'mic' : 'noMic'} size={17}/>{mic ? 'Micrófono activo' : 'Modo manual · Sin micrófono'}<span className="ml-auto"><Icon name="arrow" size={15}/></span></button>
            {mic && prefs.meter && <div className="mt-3"><p className="mb-1 text-sm font-semibold">Volumen actual: {volume}%</p>{volumeBar}</div>}
          </div>}
        </section>
      </div>

      {!projection && <>
        <section aria-label="Rarezas" className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[18px] border border-[#ece4ef] bg-[#fffdfb] px-4 py-3 sm:px-5"><span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#59436b]"><Icon name="spark" size={17}/> Rarezas</span>
          {rarities.map(r => <span key={r.name} className="rounded-full px-3 py-1 text-sm font-bold" style={{ background: r.bg, color: r.color }}><span aria-hidden="true" className="mr-1.5">{r.icon}</span>{r.name} <span className="ml-1">{r.count}</span></span>)}
        </section>

        <section className={`${card} mt-6 p-4 sm:p-6`} ref={library} tabIndex={-1} aria-labelledby="collection-title">
          <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><div className="grid size-11 shrink-0 place-items-center rounded-[13px] bg-[#eee7f7] text-[#704b91]"><Icon name="grid" size={21}/></div><div><h2 id="collection-title" className="font-display text-[24px] leading-tight font-extrabold tracking-tight">Mi colección</h2><p className="text-sm font-semibold text-[#6e6076]">Abre cajas y descubre los 20 personajes de cada colección.</p></div></div><span className="rounded-full bg-[#f1e9f7] px-3 py-2 text-sm font-extrabold text-[#654687]">{ownedHere} / 20 encontrados</span></div>
          <div role="group" aria-label="Elegir colección de la siguiente sorpresa" className="mt-5 flex flex-wrap gap-2">
            {collections.map((item, i) => <button key={item.name} aria-pressed={prefs.active === i} onClick={() => change('active', i)} className={`min-h-11 rounded-xl border px-3 text-sm font-extrabold sm:px-4 ${prefs.active === i ? 'border-[#d9c7ec] bg-[#efe6f8] text-[#634185]' : 'border-[#ede7ef] bg-white text-[#65566e] hover:bg-[#f8f3fa]'}`}><span aria-hidden="true" className="mr-1.5">{item.art}</span>{item.name}</button>)}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {collections[prefs.active].characters.map((name, index) => {
              const count = prefs.owned[`${prefs.active}-${index}`] ?? 0, tier = tiers(index)
              return <article key={name} className="relative flex min-w-0 flex-col items-center rounded-2xl border border-[#eee6f1] bg-[#fbf8fc] p-2.5 text-center">
                <div className="absolute top-2.5 right-2.5 rounded-full bg-white px-2 py-1 text-xs font-extrabold text-[#705b82]" aria-label={count ? `${count} encontrados` : 'Sin descubrir'}>{count ? `×${count}` : <Icon name="lock" size={14}/>}</div>
                <div className="h-20 w-full max-w-[125px]"><PrizeArt collection={prefs.active} index={index} locked={!count}/></div>
                <p className="mb-1.5 text-sm font-extrabold leading-tight">{name}</p><span className="mt-auto rounded-full px-2 py-0.5 text-xs font-bold" style={{ color: tier.color, background: tier.bg }}>{tier.icon} {tier.name}</span>
              </article>
            })}
          </div>
        </section>
        <footer className="mt-6 text-center text-sm font-semibold text-[#65566e]">Caja Calma · Tu colección se guarda en este navegador.</footer>
      </>}
    </main>

    <dialog ref={dialog} onCancel={e => { e.preventDefault(); setModal(null) }} className={`m-auto max-h-[calc(100dvh_-_2rem)] overflow-auto border text-[#30233c] backdrop:bg-[#2a193d80] ${modal === 'reveal' ? 'h-[100dvh] max-h-none w-full max-w-none border-0 bg-[#201333]' : 'w-[calc(100%_-_2rem)] max-w-[540px] rounded-[26px] border-[#eee4f4] bg-white p-5 shadow-2xl sm:p-7'}`} aria-labelledby="dialog-title">
      {modal === 'settings' && <>
        <div className="mb-4 flex items-center justify-between gap-2"><h2 id="dialog-title" className="font-display text-2xl font-extrabold">Ajustes del aula</h2><button className={`${softButton} w-11 px-0`} onClick={() => setModal(null)} aria-label="Cerrar ajustes"><Icon name="close"/></button></div>
        <div className="space-y-5">
          <section className="rounded-2xl border border-[#eae1ef] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-display text-lg font-extrabold">Medidor de ruido</h3><button className={softButton} disabled={micBusy} onClick={() => void toggleMic()}><Icon name={mic ? 'mic' : 'noMic'} size={17}/>{micBusy ? 'Solicitando permiso…' : mic ? 'Desactivar' : 'Activar micrófono'}</button></div>
            <p className="mt-2 text-sm text-[#604e6b]">La caja avanza mientras el volumen se mantiene a la izquierda de la línea ({threshold}%). Sin micrófono, tú controlas el reto.</p>
            {micError && <p role="alert" className="mt-2 text-sm font-bold text-[#8b382b]">{micError}</p>}
            <label className="mt-2 flex min-h-11 items-center gap-2 text-sm font-bold"><input type="checkbox" checked={prefs.meter} onChange={e => change('meter', e.target.checked)} className="size-5 accent-[#67498a]"/>Mostrar en pantalla</label>
            <p className="mb-2 text-sm font-bold">{mic ? `Volumen actual: ${volume}%` : 'Volumen actual: sin micrófono'}</p>{volumeBar}
            <div className="mt-4 grid gap-2 sm:grid-cols-3">{presets.map((item, i) => <button key={item.name} className={`min-h-11 rounded-xl border px-2 py-2 text-sm ${i === prefs.preset ? 'border-[#cdb5e0] bg-[#efe6f8]' : 'border-[#eae1ef] bg-white'}`} onClick={() => change('preset', i)} aria-pressed={prefs.preset === i}><strong className="block">{item.name}</strong>{item.help}</button>)}</div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><div><h4 className="text-sm font-extrabold">Calibración</h4><p className="text-sm text-[#604e6b]">{calibrating ? 'Mantén el aula en calma durante 2 segundos.' : 'Ajusta el medidor al ruido de fondo del aula.'}</p></div><button className={softButton} disabled={!mic || calibrating} onClick={() => void calibrate()}>{calibrating ? 'Calibrando…' : 'Calibrar'}</button></div>
            <label className="mt-4 block text-sm font-extrabold">Cuando hay demasiado ruido<select className="mt-1 block min-h-11 w-full rounded-xl border border-[#e4daec] bg-[#faf7fc] px-2 text-sm font-semibold" value={prefs.penalty} onChange={e => change('penalty', e.target.value as Preferences['penalty'])}><option value="add">Añadir 1 minuto y mostrar aviso</option><option value="reset">Reiniciar el tiempo y mostrar aviso</option></select></label>
          </section>
          <section><h3 className="font-display text-lg font-extrabold">Fondo de pantalla</h3><div className="mt-2 flex flex-wrap gap-2">{backgrounds.map((item, i) => <button key={item.name} aria-pressed={prefs.bg === i} className={`min-h-11 rounded-xl border px-3 text-sm font-bold ${prefs.bg === i ? 'border-[#775390] ring-1 ring-[#775390]' : 'border-[#e8dfef]'}`} style={{ background: item.color }} onClick={() => change('bg', i)}>{item.name}</button>)}</div></section>
          <label className="flex min-h-11 items-center gap-2 font-bold"><input type="checkbox" checked={prefs.muted} onChange={e => change('muted', e.target.checked)} className="size-5 accent-[#67498a]"/>Silenciar efectos de sonido</label>
        </div>
      </>}
      {(modal === 'reset' || modal === 'confirm') && <>
        <h2 id="dialog-title" className="font-display text-2xl font-extrabold">{modal === 'reset' ? '¿Reiniciar el temporizador?' : 'Confirma el reinicio'}</h2>
        <p className="mt-2 text-[#604e6b]">{modal === 'reset' ? 'Se perderá el progreso de esta ronda. Tu colección no cambia.' : 'El temporizador volverá al tiempo configurado y quedará en pausa.'}</p>
        <div className="mt-5 flex flex-wrap justify-end gap-2"><button className={softButton} onClick={() => setModal(null)}>Cancelar</button><button className={primary} onClick={() => modal === 'reset' ? setModal('confirm') : reset()}>{modal === 'reset' ? 'Continuar' : 'Sí, reiniciar'}</button></div>
      </>}
      {modal === 'reveal' && reward && <div className="relative isolate grid min-h-[100dvh] place-items-center overflow-hidden px-4 py-8 text-center text-white" style={{ background: `radial-gradient(ellipse at 50% 42%, ${prizeTier.color}, #201333 73%)` }}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 flex"><div className="h-full w-1/2 origin-left bg-[#211432] motion-safe:animate-[curtain_.75s_cubic-bezier(.75,0,.2,1)_both] motion-reduce:scale-x-0"/><div className="h-full w-1/2 origin-right bg-[#211432] motion-safe:animate-[curtain_.75s_cubic-bezier(.75,0,.2,1)_both] motion-reduce:scale-x-0"/></div>
        {tierOf(reward.index) >= 2 && <div aria-hidden="true" className="pointer-events-none absolute top-[46%] left-1/2 size-[145vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[repeating-conic-gradient(from_8deg,transparent_0deg_13deg,#ffedc422_14deg_20deg,transparent_21deg_31deg)] motion-safe:animate-[spin_38s_linear_infinite]"/>}
        {tierOf(reward.index) === 3 && <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_22%,#d1956b33_44%,transparent_67%)] motion-safe:animate-[halo_2.6s_ease-in-out_infinite]"/>}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">{Array.from({ length: [10, 18, 29, 43][tierOf(reward.index)] }, (_, i) => <span className="absolute motion-safe:animate-[twinkle_2s_ease-in-out_infinite_alternate]" key={i} style={{ left: `${(i * 31 + 9) % 100}%`, top: `${(i * 47 + 6) % 100}%`, animationDelay: `${i % 8 * .15}s`, fontSize: `${14 + i % 5 * 7}px`, color: i % 3 ? '#fff4d8' : '#ffd58d' }}>{i % 3 ? '✦' : '✧'}</span>)}</div>
        <div className="relative z-10 flex w-full max-w-xl flex-col items-center motion-safe:animate-[arrive_.85s_.32s_both]">
          <span className="rounded-full border border-white/50 px-4 py-2 text-sm font-extrabold tracking-[.18em] uppercase" style={{ color: prizeTier.bg }}>{prizeTier.icon} {prizeTier.name}</span>
          <div className="relative h-[clamp(11rem,42vh,24rem)] w-full max-w-[470px]">
            <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-white/30 bg-[radial-gradient(ellipse,#f5dbff55,transparent_70%)] motion-safe:animate-[halo_2.4s_ease-in-out_infinite]"/>
            <PrizeArt collection={reward.collection} index={reward.index} dance/>
          </div>
          <h2 id="dialog-title" className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">{collections[reward.collection].characters[reward.index]}</h2>
          <p className="mt-3 text-base font-semibold">{reward.count > 1 ? `×${reward.count} en tu colección` : '¡Nuevo personaje en tu colección!'}</p>
          <button className="mt-7 min-h-12 rounded-xl bg-[#fff5e8] px-6 font-extrabold text-[#452957] hover:bg-white" onClick={() => setModal(null)}>Volver al aula</button>
        </div>
      </div>}
    </dialog>
  </div>
}
