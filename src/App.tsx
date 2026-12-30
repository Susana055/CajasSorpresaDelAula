import { useEffect, useId, useRef, useState, type PointerEvent } from 'react'

const collections = [
  { name: 'Dumplings', art: '🥟', characters: ['Dumpling Azul','Dumpling Rosa','Dumpling Blanco','Dumpling Verde','Dumpling Naranja','Dumpling Morado','Dumpling Dormilón','Dumpling Sonriente','Dumpling Chocolate','Dumpling Fresa','Dumpling Sésamo Negro','Dumpling Purpurina','Dumpling Galaxia','Dumpling Matcha','Dumpling Chicle','Dumpling Cristal','Dumpling Arcoíris','Dumpling Dorado','Dumpling Diamante','Dumpling Cósmico'] },
  { name: 'Squishies', art: '🧸', characters: ['Barrita de Mantequilla','Cubito de Queso','Cacahuete','Huella de Perrito','Balón de Fútbol','Fresa','Sandía','Bola Arcoíris','NeeDoh Azul','NeeDoh Rosa','Bola Luminosa','Corazón de Purpurina','Ajolote','Capibara','Gato Mochi','Nube','NeeDoh Gigante','Mantequilla Dorada','Huella de Diamante','Squishy Galaxia Arcoíris'] },
  { name: 'Mascotas', art: '🐾', characters: ['Perrito','Gatito','Conejito','Hámster','Cobaya','Tortuga','Pez Payaso','Pajarito','Erizo','Ajolote','Nutria','Axolote','Patito','Jirafa','Tigre','Perrito Salchicha','Tiburón','T-rex','Loro Arcoíris','Unicornio'] },
]
const prizeKey = (collection: number, index: number) => `${collection === 2 ? 'mascota' : collection}-${index}`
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
  { name: 'Lavanda', color: '#eee8fa', light: '#faf7ff', dark: '#ded1f0', night: '#201333' },
  { name: 'Menta', color: '#e2f0e7', light: '#f4fbf5', dark: '#cde3d7', night: '#102c28' },
  { name: 'Melocotón', color: '#f7e8de', light: '#fff7ef', dark: '#edd7c9', night: '#361d27' },
  { name: 'Nube', color: '#e7eef9', light: '#f4f9ff', dark: '#d2e1f4', night: '#15243e' },
  { name: 'Vainilla', color: '#f8efd9', light: '#fffaf1', dark: '#ebdbb4', night: '#312318' },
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
  close: 'm6 6 12 12M18 6 6 18', arrow: 'm9 5 7 7-7 7', back: 'M20 12H4m7-7-7 7 7 7',
  landscape: 'M3 4h18v16H3zM3 17l6-6 4 4 2-2 6 6m-4-9h.01',
  gift: 'M4 10h16v11H4zm-1-5h18v5H3zm9 0v16m0-16C9 5 6 5 6 3s4-2 6 2Zm0 0c3 0 6 0 6-2s-4-2-6 2Z',
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function Logo() {
  return <svg aria-hidden="true" viewBox="0 0 46 46" className="size-11"><rect width="46" height="46" rx="14" fill="#e9def6"/><path d="M9 29c0-3 3-5 5-8 2-5 5-8 9-8s7 3 9 8c2 3 5 5 5 8 0 6-28 6-28 0Z" fill="#fff7ed" stroke="#6d4c9a" strokeWidth="1.6"/><path d="M17 21c2-1 2-4 3-5m2 5c2-2 2-5 2-6m3 6c1-2 0-4 0-5" stroke="#b59ad5" strokeWidth="1.4" strokeLinecap="round"/><circle cx="19" cy="27" r="1.2" fill="#493365"/><circle cx="27" cy="27" r="1.2" fill="#493365"/><path d="M21.5 28.5q1.5 2 3 0" fill="none" stroke="#493365" strokeLinecap="round"/><path d="M34 8v7m-3.5-3.5h7" stroke="#9672c2" strokeLinecap="round" strokeWidth="1.5"/></svg>
}

function BambooBasket({ lifted, sad, id }: { lifted: boolean; sad: boolean; id: string }) {
  return <g strokeLinejoin="round">
    <defs>
      <linearGradient id={`${id}bamboo`}><stop stopColor="#ab6b3d"/><stop offset=".22" stopColor="#e9b87a"/><stop offset=".52" stopColor="#f5d39d"/><stop offset="1" stopColor="#ad7145"/></linearGradient>
      <linearGradient id={`${id}lid`} x2="0" y2="1"><stop stopColor="#ffeecc"/><stop offset="1" stopColor="#e6b77c"/></linearGradient>
      <pattern id={`${id}weave`} width="16" height="16" patternTransform="rotate(-27)" patternUnits="userSpaceOnUse"><path d="M0 4h8v8h8M4 0v4m8 0v8m-8 0v4" fill="none" stroke="#9d6136" strokeWidth="2" opacity=".43"/><path d="M0 6h8m0 8h8" stroke="#fff4d6" strokeWidth="1.8" opacity=".8"/></pattern>
    </defs>
    <path d="M181 175h258l-8 61c-7 53-235 53-242 0Z" fill={`url(#${id}bamboo)`} stroke="#895232" strokeWidth="2.5"/>
    <path d="M185 200c19 49 228 49 250 0m-247 25c18 47 224 47 244 0m-241 15c30 43 206 43 238 0" fill="none" stroke="#996239" strokeOpacity=".65" strokeWidth="2.3"/>
    <path d="M196 220c20 26 80 32 114 32s94-6 114-32" fill="none" stroke="#ffedca" strokeOpacity=".7" strokeWidth="2"/>
    <ellipse cx="310" cy="177" rx="130" ry="47" fill="#744626" stroke="#8d5631" strokeWidth="2"/>
    {lifted && <ellipse cx="310" cy="174" rx="105" ry="31" fill="#fbd887" className="motion-safe:animate-[halo_1s_ease-in-out_infinite]"/>}
    <g transform={lifted ? 'translate(-9 -52) rotate(-13 310 139)' : undefined}>
      <path d="M173 143h274v28c0 27-61 49-137 49s-137-22-137-49Z" fill={`url(#${id}bamboo)`} stroke="#895232" strokeWidth="2.5"/>
      <path d="M174 158c12 27 66 48 136 48s123-21 136-48" fill="none" stroke="#99613d" strokeWidth="2" opacity=".72"/>
      <ellipse cx="310" cy="142" rx="137" ry="49" fill={`url(#${id}lid)`} stroke="#935c36" strokeWidth="2.6"/>
      <ellipse cx="310" cy="142" rx="122" ry="40" fill={`url(#${id}weave)`} stroke="#b58251" strokeWidth="2"/>
      <ellipse cx="310" cy="142" rx="130" ry="45" fill="none" stroke="#fff2cf" strokeWidth="1.8"/>
      <path d="M294 139q0-20 16-20t16 20" fill="none" stroke="#945b35" strokeWidth="10" strokeLinecap="round"/><path d="M294 137q0-20 16-20t16 20" fill="none" stroke="#f1c284" strokeWidth="6" strokeLinecap="round"/>
    </g>
    <g stroke="#5b372d" strokeWidth="3" strokeLinecap="round" fill="none"><path d={sad ? 'm289 235 4 3m33 0 4-3m-25 13q5-6 10 0' : 'M291 232v4m38-4v4m-25 4q6 7 12 0'}/></g>
    <path d="M282 239h5m46 0h5" stroke="#b85752" strokeWidth="3" strokeLinecap="round"/>
  </g>
}

function BoxArt({ ready, cracked, sad, urgent = false, bamboo = false, blue = false }: { ready: boolean; cracked: boolean; sad: boolean; urgent?: boolean; bamboo?: boolean; blue?: boolean }) {
  const id = useId()
  const fill = (key: string) => `url(#${id}${key})`
  return <svg aria-hidden="true" viewBox="0 0 620 320" className="h-full w-full overflow-visible">
    <defs>
      <radialGradient id={`${id}a`}><stop stopColor="#fffdfc"/><stop offset="1" stopColor="#fffdfc" stopOpacity="0"/></radialGradient>
      <linearGradient id={`${id}f`} x2=".95" y2="1"><stop stopColor={blue ? '#c4ecfe' : '#dec8ff'}/><stop offset=".56" stopColor={blue ? '#8ec8ee' : '#bc9be9'}/><stop offset="1" stopColor={blue ? '#609dcf' : '#a280d0'}/></linearGradient>
      <linearGradient id={`${id}s`} x2=".95" y2="1"><stop stopColor={blue ? '#79b3df' : '#b593e0'}/><stop offset="1" stopColor={blue ? '#4675ac' : '#8969bb'}/></linearGradient>
      <linearGradient id={`${id}t`} x2="0" y2="1"><stop stopColor={blue ? '#eafbff' : '#f6eaff'}/><stop offset="1" stopColor={blue ? '#afdafa' : '#d5b9f5'}/></linearGradient>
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
    <g className={`origin-center ${urgent || cracked ? 'motion-safe:animate-[rattle_.42s_ease-in-out_infinite]' : ready ? 'motion-safe:animate-[drift_2s_ease-in-out_infinite]' : 'motion-safe:animate-[drift_6s_ease-in-out_infinite]'}`} strokeLinejoin="round">
      {bamboo ? <BambooBasket lifted={cracked} sad={sad} id={id}/> : <>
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
      {blue ? <g fill="#326592"><circle cx="274" cy="225" r="1.4"/><circle cx="278" cy="223" r="1.4"/><circle cx="282" cy="225" r="1.4"/><path d="M274 230q4-7 8 0 1 4-4 2-5 2-4-2Z"/></g> : <path d="M278 220q0 7-6 7 6 0 6 7 0-7 6-7-6 0-6-7Z" fill="#8864b6"/>}
      <g stroke="#534078" strokeWidth="2.4" strokeLinecap="round" fill="none"><path d={sad ? 'm237 215 3 3m9 1 3-2m-10 11q3-4 6 0' : 'M237 216v3m13 0v3m-9 1q2 4 5 1'}/></g>
      <path d="m231 222 4 1m18 3 4 1" stroke="#efb1c6" strokeWidth="3" strokeLinecap="round"/>
      </>}
    </g>
  </svg>
}

const dumplingColors = ['#a7cafa','#f5aabf','#fff7e8','#b6dfb5','#ffd09b','#cab3ee','#d7caf7','#ffe091','#ce9a86','#fa9bb3','#ceab8d','#f3bbe7','#8d88ce','#adc786','#ffaed5','#aee6f0','#f2a8cc','#f8cd71','#b4e5f8','#8c79cc']
const squishyArt = ['🧈','🧀','🥜','🐾','⚽','🍓','🍉','🌈','🔵','🩷','🟢','💖','🦎','🐹','🐱','☁️','🔮','🧈','💎','🌌']
const petArt = ['🐶','🐱','🐰','🐹','🐹','🐢','🐠','🐦','🦔','', '🦦','', '🐤','🦒','🐯','🐕','🦈','🦖','🦜','🦄']

function PetArt({ index }: { index: number }) {
  const accent = dumplingColors[index]
  return <g>
    <circle cx="80" cy="57" r="44" fill={accent} opacity=".52"/>
    <path d="M30 48q0 7-7 7 7 0 7 7 0-7 7-7-7 0-7-7Zm97 18q0 5-5 5 5 0 5 5 0-5 5-5-5 0-5-5Z" fill="#fff8dd"/>
    {index === 9 || index === 11 ? <g stroke="#644769" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M100 71q22 0 31-19 8 24-16 34l-19-2Z" fill={index === 9 ? '#ef9dbb' : '#9cc9ea'}/>
      <path d="M53 45 37 33l5 17-14-3 12 16-12 8 21 3m56-29 16-12-5 17 14-3-12 16 12 8-21 3" fill={index === 9 ? '#ef78a6' : '#a28adb'}/>
      <path d="M45 64c0-19 15-27 35-27s35 8 35 27-14 30-35 30-35-11-35-30Z" fill={index === 9 ? '#ffb8cf' : '#bce7f7'}/>
      <path d="M65 62v3m30-3v3m-21 5q6 6 12 0" fill="none" strokeLinecap="round"/>
    </g> : <>
      <text x="80" y="82" textAnchor="middle" fontSize={index === 15 ? 56 : 65}>{petArt[index]}</text>
      {index === 4 && <path d="M65 80q15-13 30 0l-15 12Z" fill="#e4a85f" stroke="#674733" strokeWidth="2"/>}
    </>}
    {index >= 16 && <path d="M120 24q0 9-9 9 9 0 9 9 0-9 9-9-9 0-9-9Z" fill="#fff0ac" stroke="#ac8151" strokeWidth="1.2"/>}
  </g>
}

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
        {index === 10 && <path d="m74 36 2 3m14-5-1 4m-26 8 1 3m29-4 3 2m7 3-2 3" stroke="#544454" strokeWidth="3.2" strokeLinecap="round"/>}
        {index === 16 && <path d="M39 84q40 16 82 0" stroke="#fcce75" strokeWidth="4" fill="none" />}
        {index >= 17 && <path d="m72 16 8-8 8 8-8 9z" fill={index === 17 ? '#ffe799' : '#d5fbff'} stroke="#8e6ead" strokeWidth="1.4"/>}
      </>}
    </g> : collection === 2 ? <PetArt index={index}/> : <>
      <path d="M34 72c0-27 19-49 46-49s46 22 46 49c0 20-18 29-46 29s-46-9-46-29Z" fill={`url(#${id})`} stroke="#9073ac" strokeWidth="2.5"/>
      <text x="80" y="77" textAnchor="middle" fontSize="45">{squishyArt[index]}</text>
    </>}
  </svg>
}

const card = 'rounded-[26px] border border-[#eae3ef] bg-white shadow-[0_3px_0_#ece5ef66]'
const softButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#e9e0f0] bg-white px-3 font-bold text-[#594568] transition hover:bg-[#f4edf8] disabled:cursor-not-allowed disabled:text-[#796b85]'
const primary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#286653] px-4 font-bold text-white shadow-[0_3px_0_#1f4e40] transition hover:bg-[#205846] active:translate-y-0.5 active:shadow-none'

function CollectionChoice({ selected, onChoose }: { selected: number; onChoose: (value: number) => void }) {
  return <div role="group" aria-label="Colecciones" className="flex flex-wrap gap-2">
    {collections.map((item, i) => <button key={item.name} aria-pressed={selected === i} onClick={() => onChoose(i)} className={`min-h-11 rounded-xl border px-3 text-sm font-extrabold sm:px-4 ${selected === i ? 'border-[#cdb8e4] bg-[#efe6f8] text-[#634185]' : 'border-[#ede7ef] bg-white text-[#65566e] hover:bg-[#f8f3fa]'}`}><span aria-hidden="true" className="mr-1.5">{item.art}</span>{item.name}</button>)}
  </div>
}

function ShelfPrize({ collection, index, name, count }: { collection: number; index: number; name: string; count: number }) {
  const [hop, setHop] = useState(0)
  const [jumping, setJumping] = useState(false)
  const tier = rarities[tierOf(index)]
  const contents = <>
    <div className="absolute top-2.5 right-2.5 rounded-full bg-white px-2 py-1 text-xs font-extrabold text-[#705b82]">{count ? `×${count}` : <Icon name="lock" size={14}/>}</div>
    {count ? <div className="h-23 w-full max-w-[122px]" key={hop}><div onAnimationEnd={() => setJumping(false)} className={`size-full ${jumping ? 'motion-safe:animate-[shelf-hop_.76s_ease_both]' : ''}`}><PrizeArt collection={collection} index={index}/></div></div> : <div aria-hidden="true" className="grid h-23 place-items-center"><span className="grid size-12 place-items-center rounded-full border border-dashed border-[#c5b2d5] bg-[#eee6f5] font-display text-2xl font-extrabold text-[#755c89]">?</span></div>}
    <span className="mb-1.5 text-sm font-extrabold leading-tight">{count ? name : 'Por descubrir'}</span>
    <span className="mt-auto rounded-full px-2 py-0.5 text-xs font-bold" style={{ color: tier.color, background: tier.bg }}>{tier.icon} {tier.name}</span>
  </>
  const tile = 'relative flex min-h-[150px] min-w-0 flex-col items-center rounded-t-2xl rounded-b-md border border-[#e8deee] bg-gradient-to-b from-white to-[#f6eff8] px-2 py-2.5 text-center'
  return count ? <button className={`${tile} transition hover:border-[#b39cca] hover:from-[#fdf8ff]`} aria-label={`${name}, ${count} en tu colección. Haz que salte.`} onClick={() => { setJumping(true); setHop(value => value + 1) }}>{contents}</button> : <div className={tile}>{contents}</div>
}

type Point = { x: number; y: number }
type Preferences = { active: number; bg: number; muted: boolean; preset: number; meter: boolean; penalty: 'add' | 'reset'; owned: Record<string, number>; park: Record<string, Point> }
const defaults: Preferences = { active: 0, bg: 0, muted: false, preset: 0, meter: true, penalty: 'add', owned: {}, park: {} }

function parkPoint(x: number, y: number): Point {
  return { x: Math.min(87, Math.max(13, x)), y: Math.min(84, Math.max(18, y)) }
}

function Garden({ owned, park, onMove }: { owned: Preferences['owned']; park: Preferences['park']; onMove: (key: string, point?: Point) => void }) {
  const figures = collections.flatMap((item, collection) => item.characters.map((name, index) => ({ name, collection, index, key: prizeKey(collection, index) })).filter(item => owned[item.key]))
  const [pick, setPick] = useState('')
  const [walking, setWalking] = useState(true)
  const [drag, setDrag] = useState<{ key: string; point: Point } | null>(null)
  const board = useRef<HTMLDivElement>(null)
  const pointer = useRef<{ id: number; key: string } | null>(null)
  const selected = figures.find(figure => figure.key === pick)
  function measure(e: PointerEvent<HTMLElement>) {
    const rect = board.current?.getBoundingClientRect()
    return rect ? parkPoint((e.clientX - rect.left) / rect.width * 100, (e.clientY - rect.top) / rect.height * 100) : parkPoint(50, 62)
  }
  return <section id="jardin" tabIndex={-1} aria-labelledby="garden-title" className={`${card} mt-5 scroll-mt-4 p-4 sm:p-6`}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h2 id="garden-title" className="font-display text-2xl font-extrabold">El jardín</h2><p className="mt-1 text-sm font-semibold text-[#5e4b6c]">{figures.length ? 'Coloca una figura y muévela arrastrándola o con las flechas del teclado.' : 'Abre tu primera caja para llenar este jardín de figuras.'}</p></div>
      <button className={softButton} aria-pressed={walking} onClick={() => setWalking(value => !value)}><Icon name={walking ? 'pause' : 'play'} size={16}/>{walking ? 'Pausar paseo' : 'Dejar pasear'}</button>
    </div>
    <div className="mt-4 flex flex-wrap items-end gap-2">
      <label className="min-w-0 text-sm font-extrabold">Figura descubierta<select value={selected?.key ?? ''} onChange={e => setPick(e.target.value)} disabled={!figures.length} className="mt-1 block min-h-11 max-w-full rounded-xl border border-[#e4daec] bg-[#faf7fc] px-3 text-sm font-semibold"><option value="">Elige una figura</option>{figures.map(figure => <option key={figure.key} value={figure.key}>{figure.name} · {collections[figure.collection].name}</option>)}</select></label>
      <button className={softButton} disabled={!selected || !!park[pick]} onClick={() => onMove(pick, parkPoint(24 + (Object.keys(park).length * 23) % 58, 53 + (Object.keys(park).length * 11) % 29))}><Icon name="plus" size={16}/> Colocar</button>
      {selected && park[pick] && <button className={softButton} onClick={() => onMove(pick)}>Quitar del jardín</button>}
    </div>
    <div ref={board} className="relative mt-4 h-[clamp(230px,43vw,390px)] overflow-hidden rounded-[22px] border border-[#d7e4d8] bg-[#edf7ed]">
      <svg aria-hidden="true" viewBox="0 0 960 390" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <rect width="960" height="390" fill="#e7f2ee"/><circle cx="780" cy="83" r="39" fill="#fff5d7"/>
        <path d="M0 202Q184 60 376 232 517 100 713 195 839 114 960 157V390H0Z" fill="#d3e8d7"/>
        <path d="M0 265Q147 189 299 253T596 240 960 221V390H0Z" fill="#bdddc3"/>
        <path d="M503 390c-91-48-68-74 32-92 62-10 165-26 113-65 76 43-20 68-62 81-68 21-67 44 94 76Z" fill="#f6e9cb"/>
        <ellipse cx="202" cy="318" rx="113" ry="35" fill="#cde9e9" stroke="#a2cbcb" strokeWidth="3"/>
        <path d="M133 319h36m47 9h41m3-18h21" stroke="#f3fcf5" strokeWidth="3" strokeLinecap="round"/>
        <path d="m58 334-7-11m7 11 6-17m690 28-6-14m6 14 7-14m106-45-5-13m5 13 7-16" stroke="#61987c" fill="none" strokeWidth="3" strokeLinecap="round"/>
      </svg>
      {figures.filter(figure => park[figure.key]).map(figure => {
        const moving = drag?.key === figure.key
        const point = moving ? drag.point : park[figure.key]
        return <button key={figure.key} aria-label={`${figure.name}. Usa las flechas para mover la figura.`} title={figure.name} className={`absolute grid h-[64px] w-[72px] -translate-x-1/2 -translate-y-1/2 touch-none place-items-center rounded-xl sm:h-[80px] sm:w-[92px] ${moving ? 'z-20 cursor-grabbing' : 'cursor-grab'}`} style={{ left: `${point.x}%`, top: `${point.y}%`, zIndex: moving ? 100 : Math.round(point.y) }} onPointerDown={e => {
          if (e.button !== 0 || pointer.current) return
          e.currentTarget.setPointerCapture(e.pointerId); pointer.current = { id: e.pointerId, key: figure.key }
          setPick(figure.key); setDrag({ key: figure.key, point: park[figure.key] })
        }} onPointerMove={e => {
          if (pointer.current?.id === e.pointerId && pointer.current.key === figure.key) setDrag({ key: figure.key, point: measure(e) })
        }} onPointerUp={e => {
          if (pointer.current?.id !== e.pointerId || pointer.current.key !== figure.key) return
          if (drag) onMove(figure.key, drag.point)
          pointer.current = null; setDrag(null)
        }} onLostPointerCapture={() => { if (pointer.current?.key === figure.key) { pointer.current = null; setDrag(null) } }}
        onKeyDown={e => {
          const shifts: Record<string, [number, number]> = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }
          if (!shifts[e.key]) return
          e.preventDefault()
          const [x, y] = shifts[e.key]
          onMove(figure.key, parkPoint(point.x + x, point.y + y))
        }} onClick={() => setPick(figure.key)}>
          <span className={`pointer-events-none size-full ${walking && !drag ? 'motion-safe:animate-[garden-walk_5.6s_ease-in-out_infinite]' : ''}`} style={{ animationDelay: `${-(figure.index % 7) * .64}s` }}><PrizeArt collection={figure.collection} index={figure.index}/></span>
        </button>
      })}
    </div>
  </section>
}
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
  const [modal, setModal] = useState<'settings' | 'background' | 'time' | 'reset' | 'confirm' | 'clear' | 'clear-confirm' | 'reveal' | null>(null)
  const [minutes, setMinutes] = useState('10')
  const [view, setView] = useState<'class' | 'library'>('class')
  const [shelf, setShelf] = useState(prefs.active)
  const dialog = useRef<HTMLDialogElement>(null)
  const library = useRef<HTMLHeadingElement>(null)
  const classroom = useRef<HTMLHeadingElement>(null)
  const [mic, setMic] = useState(false)
  const [micBusy, setMicBusy] = useState(false)
  const [micError, setMicError] = useState('')
  const [volume, setVolume] = useState(0)
  const [baseline, setBaseline] = useState(0)
  const [calibrating, setCalibrating] = useState(false)
  const [notice, setNotice] = useState('')
  const audio = useRef<AudioContext | null>(null)
  const input = useRef<{ context: AudioContext; stream: MediaStream; analyser: AnalyserNode; source: MediaStreamAudioSourceNode } | null>(null)
  const loudSince = useRef(0)
  const cooldown = useRef(0)
  const alive = useRef(true)
  const threshold = presets[prefs.preset].limit
  const theme = backgrounds[prefs.bg]
  const discovered = (collection: number) => collections[collection].characters.filter((_, i) => prefs.owned[prizeKey(collection, i)]).length
  const ownedHere = discovered(shelf)
  const totalOwned = collections.reduce((total, _, index) => total + discovered(index), 0)
  const urgent = running && seconds > 0 && seconds <= 5
  const stageBackground = `radial-gradient(ellipse at 50% 47%, ${theme.light} 0%, ${theme.color} 69%, ${theme.dark} 130%)`
  const prizeTier = reward ? tiers(reward.index) : rarities[0]
  const rank = reward ? tierOf(reward.index) : 0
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
    if (modal === 'clear-confirm' || modal === 'confirm') el?.querySelector<HTMLElement>('[data-safe-action]')?.focus()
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

  function stopMic() {
    const current = input.current
    input.current = null
    current?.source.disconnect()
    current?.stream.getTracks().forEach(track => track.stop())
    void current?.context.close()
    setMic(false); setVolume(0); setBaseline(0); setCalibrating(false)
    loudSince.current = 0; cooldown.current = 0
  }

  async function toggleMic() {
    setMicError('')
    if (mic) { stopMic(); return }
    if (!navigator.mediaDevices?.getUserMedia) { setMicError('Abre la página en HTTPS para usar el micrófono. Si no está disponible, puedes seguir en modo manual.'); return }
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
      const source = context.createMediaStreamSource(stream)
      source.connect(analyser)
      input.current = { stream, context, analyser, source }
      const activeStream = stream
      stream.getAudioTracks().forEach(track => track.addEventListener('ended', () => {
        if (input.current?.stream !== activeStream) return
        stopMic(); setMicError('El micrófono se ha desconectado. Vuelve a activarlo o sigue en modo manual.')
      }, { once: true }))
      setMic(true)
    } catch (error) {
      stream?.getTracks().forEach(track => track.stop())
      if (context) void context.close()
      if (alive.current) {
        const kind = error instanceof DOMException ? error.name : ''
        setMicError(kind === 'NotAllowedError' ? 'El navegador bloqueó el micrófono. Revisa los permisos del sitio. Si la vista previa lo bloquea, abre la página publicada en una pestaña propia.' : kind === 'NotFoundError' ? 'No se encontró un micrófono en este dispositivo. Puedes seguir en modo manual.' : 'No se pudo activar el micrófono. Comprueba que esté conectado y disponible.')
      }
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

  function addExtraTime() {
    if (finish) return
    if (running) setDeadline(previous => previous + 60000)
    setSeconds(previous => previous + 60)
    setNotice('Se añadió 1 minuto al reto.')
  }

  function editTime() {
    setMinutes(String(Math.round(duration / 60 * 100) / 100))
    setModal('time')
  }

  function applyTime() {
    const value = Number(minutes)
    if (finish || !minutes.trim() || !Number.isFinite(value) || value < .5 || value > 120) return
    const next = Math.round(value * 60)
    setDuration(next); setSeconds(next)
    if (running) setDeadline(Date.now() + next * 1000)
    setNotice(''); setModal(null); loudSince.current = 0
  }

  function moveFigure(key: string, point?: Point) {
    setPrefs(p => {
      const park = { ...p.park }
      if (point) park[key] = point
      else delete park[key]
      return { ...p, park }
    })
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
    const key = prizeKey(prefs.active, index)
    const count = (prefs.owned[key] ?? 0) + 1
    setPrefs(p => ({ ...p, owned: { ...p.owned, [key]: count } }))
    setReward({ index, count, collection: prefs.active })
    setModal('reveal'); chime(rank)
  }

  const digits = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
  const progress = Math.min(100, Math.round(seconds / duration * 100))
  const bgChoices = <div className="mt-2 flex flex-wrap gap-2">{backgrounds.map((item, i) => <button key={item.name} aria-pressed={prefs.bg === i} className={`flex min-h-11 items-center gap-2 rounded-xl border bg-white px-3 text-sm font-bold ${prefs.bg === i ? 'border-[#775390] ring-1 ring-[#775390]' : 'border-[#e8dfef]'}`} onClick={() => change('bg', i)}><span aria-hidden="true" className="size-4 rounded-full border border-black/15" style={{ background: item.color }}/>{item.name}</button>)}</div>
  function navigate(target: 'class' | 'library') {
    if (target === 'library' && view !== 'library') setShelf(prefs.active)
    setView(target)
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' })
      const heading = target === 'library' ? library.current : classroom.current
      heading?.focus({ preventScroll: true })
    })
  }
  function leaveReveal(target: 'class' | 'library') {
    reset()
    navigate(target)
  }
  const volumeBar = <div role="meter" aria-label="Volumen ambiente" aria-valuemin={0} aria-valuemax={100} aria-valuenow={volume} className="relative h-2.5 rounded-full bg-[#eeeaf2]">
    <div className={`h-full rounded-full transition-[width] ${volume > threshold ? 'bg-[#ae513b]' : 'bg-[#579b7f]'}`} style={{ width: `${volume}%` }} />
    <div title={`Límite ${threshold}%`} className="absolute -top-1 h-[18px] w-0.5 rounded-full bg-[#71568b]" style={{ left: `${threshold}%` }} />
  </div>

  return <div className="min-h-screen bg-[#fbf9f6] text-[#30233c]" style={projection ? { background: stageBackground } : undefined}>
    {!projection && <header className="border-b border-[#ece5ed] bg-[#fffdfb]">
      <div className="mx-auto flex min-h-[76px] max-w-[1320px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-2 sm:px-8">
        <button type="button" onClick={() => navigate('class')} className="flex min-h-11 items-center gap-3 text-left"><Logo/><span><span className="block font-display text-[21px] leading-tight font-extrabold tracking-tight">Caja Calma<span className="text-[#815ca9]">.</span></span><span className="block text-sm font-semibold text-[#65566e]">Un ratito de calma, una sorpresa</span></span></button>
        <nav aria-label="Navegación principal" className="flex items-center gap-1 sm:gap-2">
          <button className={`flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-extrabold ${view === 'class' ? 'bg-[#f0e8f7] text-[#66438d]' : 'text-[#5e5068] hover:bg-[#f3edf6]'}`} aria-current={view === 'class' ? 'page' : undefined} onClick={() => navigate('class')}><Icon name="clock" size={17}/> <span>Aula</span></button>
          <button className={`flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-extrabold ${view === 'library' ? 'bg-[#f0e8f7] text-[#66438d]' : 'text-[#5e5068] hover:bg-[#f3edf6]'}`} aria-current={view === 'library' ? 'page' : undefined} onClick={() => navigate('library')}><Icon name="grid" size={17}/> <span>Mi colección</span></button>
        </nav>
        <div className="flex items-center gap-2">
          <button className={`${softButton} w-11 px-0`} aria-label={prefs.muted ? 'Activar sonidos' : 'Silenciar efectos'} aria-pressed={prefs.muted} title={prefs.muted ? 'Activar sonidos' : 'Silenciar efectos'} onClick={() => change('muted', !prefs.muted)}><Icon name={prefs.muted ? 'mute' : 'sound'}/></button>
          <button className={`${softButton} w-11 px-0`} aria-label="Cambiar fondo" title="Cambiar fondo" onClick={() => setModal('background')}><Icon name="landscape"/></button>
          <button className={`${softButton} w-11 px-0`} aria-label="Modo grande" title="Modo grande" onClick={() => { setView('class'); setProjection(true); window.scrollTo(0, 0) }}><Icon name="expand"/></button>
          <button className={`${softButton} w-11 px-0`} aria-label="Ajustes" title="Ajustes" onClick={() => setModal('settings')}><Icon name="gear"/></button>
        </div>
      </div>
    </header>}

    {view === 'class' ? <main className={`mx-auto max-w-[1320px] px-4 pb-9 sm:px-8 ${projection ? 'flex min-h-screen flex-col justify-center pt-16 sm:pt-10' : 'pt-8 sm:pt-9'}`}>
      {!projection && <div className="mb-6">
        <div className="mb-2 flex items-center gap-2 text-sm font-extrabold tracking-[.13em] text-[#72508f] uppercase"><Icon name="spark" size={15}/> El rincón de la calma</div>
        <h1 ref={classroom} tabIndex={-1} className="font-display text-[35px] leading-[1.1] font-extrabold tracking-[-.04em] sm:text-[47px]">La caja misteriosa</h1>
        <p className="mt-2 text-[16px] font-semibold text-[#65566e]">Un reto de calma en equipo. Cuando termine el tiempo, ¡habrá una sorpresa!</p>
      </div>}
      {projection && <><h1 ref={classroom} tabIndex={-1} className="sr-only">Aula en modo grande</h1><div className="fixed top-3 right-3 z-20 flex gap-2">
        <button className={softButton} onClick={() => navigate('library')}><Icon name="grid" size={17}/> Mi colección</button>
        <button className={`${softButton} w-11 px-0`} aria-label="Ajustes" title="Ajustes" onClick={() => setModal('settings')}><Icon name="gear"/></button>
        <button className={`${softButton} w-11 px-0`} aria-label="Cambiar fondo" title="Cambiar fondo" onClick={() => setModal('background')}><Icon name="landscape"/></button>
        <button className={`${softButton} w-11 px-0`} aria-label="Salir del modo grande" title="Salir del modo grande" onClick={() => setProjection(false)}><Icon name="shrink"/></button>
      </div></>}

      <div className={`grid items-stretch ${projection ? 'gap-2' : 'gap-5 lg:grid-cols-[minmax(0,1.78fr)_minmax(340px,1fr)]'}`}>
        <section aria-label="Caja sorpresa" className={`relative isolate flex min-w-0 flex-col overflow-hidden rounded-[28px] ${projection ? 'min-h-[clamp(17rem,56dvh,42rem)]' : 'min-h-[370px] border border-[#e5d9ee] sm:min-h-[425px]'}`} style={projection ? undefined : { background: stageBackground }}>
          {!projection && <div className="relative z-10 flex flex-wrap justify-between gap-2 px-4 pt-4 sm:px-5 sm:pt-5">
            <span className="inline-flex min-h-8 items-center gap-2 rounded-full border border-white bg-[#fffcffd9] px-3 text-sm font-extrabold text-[#634386]"><Icon name="gift" size={15}/> {collections[prefs.active].name}</span>
            <span className="inline-flex min-h-8 items-center gap-2 rounded-full border border-white bg-[#fffcffd9] px-3 text-sm font-bold text-[#523d65]"><span className={`size-2 rounded-full ${notice ? 'bg-[#a94d42]' : running || finish ? 'bg-[#418568]' : 'bg-[#977bb1]'}`}/>{reward ? 'Sorpresa encontrada' : finish ? 'Lista para abrir' : running ? 'Reto en marcha' : 'En espera'}</span>
          </div>}
          <div className={`relative mx-auto flex w-full flex-1 items-center justify-center ${projection ? 'min-h-[210px]' : 'min-h-[225px]'}`}>
            {reward ? <div className="h-[210px] w-[280px] sm:h-[260px] sm:w-[350px]"><PrizeArt collection={reward.collection} index={reward.index} dance/></div> :
              <div className={`absolute inset-x-0 inset-y-[-10px] ${projection ? 'mx-auto max-w-[880px]' : ''}`}><BoxArt ready={finish} cracked={step > 0} sad={!!notice} urgent={urgent} bamboo={prefs.active === 0} blue={prefs.active === 2}/></div>}
            {finish && !reward && <button onClick={strike} aria-label={step ? 'Dar el segundo golpe y abrir la caja' : 'Dar el primer golpe a la caja'} className="absolute inset-3 z-10 cursor-pointer rounded-2xl"/>}
          </div>
          <div className="relative z-10 px-4 pb-6 text-center sm:pb-7" aria-live="polite">
            <h2 className="font-display text-[22px] leading-tight font-extrabold tracking-tight text-[#443053] sm:text-[25px]">{reward ? collections[reward.collection].characters[reward.index] : step ? '¡Un golpe más!' : finish ? '¡Hora de abrir la caja!' : urgent ? '¡Ya casi!' : '¿Qué habrá dentro?'}</h2>
            <p className="mt-1.5 text-sm font-semibold text-[#5e4b6c] sm:text-[15px]">{reward ? `${prizeTier.name} · Guardado en tu colección` : step ? 'Vuelve a pulsar la caja para abrirla.' : finish ? 'Haz doble clic o pulsa la caja dos veces.' : 'La caja se desbloquea cuando acaba el tiempo.'}</p>
          </div>
          {notice && <div role="alert" className="absolute inset-x-3 top-1/2 z-20 -translate-y-1/2 rounded-2xl border-2 border-[#b96757] bg-[#fff1eb] px-4 py-5 text-center text-[#7c3027] shadow-lg"><p className="font-display text-2xl font-extrabold sm:text-3xl">{notice}</p><p className="mt-1 font-semibold">Bajemos la voz para volver a la calma.</p></div>}
        </section>

        <section aria-label="Temporizador del aula" className={`${projection ? 'mx-auto w-full max-w-md px-3 text-center' : `${card} p-4 sm:p-6`} flex min-w-0 flex-col`}>
          {!projection && <div className="flex items-center gap-3"><div className="grid size-11 shrink-0 place-items-center rounded-[13px] bg-[#eee7f7] text-[#704b91]"><Icon name="clock" size={22}/></div><div><h2 className="font-display text-[21px] leading-tight font-extrabold tracking-tight">Temporizador</h2><p className="text-sm font-semibold text-[#6e6076]">Tiempo de calma</p></div></div>}
          <div className={`${projection ? 'py-1' : 'mt-4 rounded-[20px] border border-[#eee7f1] bg-[#faf7fc] p-3 sm:p-4'} ${urgent ? 'text-[#226347] motion-safe:animate-[green-pulse_1s_ease-in-out_infinite]' : ''}`}>
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <div className="min-w-0 text-center">
                <div role="timer" aria-label={`Tiempo restante ${Math.floor(seconds / 60)} minutos ${seconds % 60} segundos`} className={`font-display font-extrabold leading-none tracking-[-.07em] whitespace-nowrap tabular-nums ${projection ? 'text-[clamp(3rem,7vw,7rem)]' : 'text-[clamp(2.65rem,9vw,4.4rem)]'}`}>{digits}</div>
                {!finish && <button className="min-h-11 rounded-lg px-2 text-sm font-extrabold text-[#60447d] underline decoration-[#9b7db4] underline-offset-4 hover:bg-white/60" onClick={editTime}>Editar minutos</button>}
              </div>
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
            {!finish && <button className={`${softButton} grow`} onClick={addExtraTime} aria-label="Añadir un minuto extra a esta ronda"><Icon name="plus" size={17}/> 1 min extra</button>}
          </div>
          {!projection && <div className="mt-auto pt-4">
            <button onClick={() => setModal('settings')} className="flex min-h-11 w-full items-center gap-2 rounded-xl border border-[#e7eee8] bg-[#f2f7f2] px-3 text-left text-sm font-extrabold text-[#355f50] hover:bg-[#e8f2eb]"><Icon name={mic ? 'mic' : 'noMic'} size={17}/>{mic ? 'Micrófono activo' : 'Modo manual · Sin micrófono'}<span className="ml-auto"><Icon name="arrow" size={15}/></span></button>
            {mic && prefs.meter && <div className="mt-3"><p className="mb-1 text-sm font-semibold">Volumen actual: {volume}%</p>{volumeBar}</div>}
          </div>}
          {projection && mic && prefs.meter && <div className="mt-3"><p className="mb-1 text-sm font-semibold">Volumen actual: {volume}%</p>{volumeBar}</div>}
        </section>
      </div>

      {!projection && <>
        <section aria-label="Rarezas" className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[18px] border border-[#ece4ef] bg-[#fffdfb] px-4 py-3 sm:px-5"><span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#59436b]"><Icon name="spark" size={17}/> Rarezas</span>
          {rarities.map(r => <span key={r.name} className="rounded-full px-3 py-1 text-sm font-bold" style={{ background: r.bg, color: r.color }}><span aria-hidden="true" className="mr-1.5">{r.icon}</span>{r.name} <span className="ml-1">{r.count}</span></span>)}
        </section>

        <section aria-labelledby="choose-title" className={`${card} mt-5 flex flex-wrap items-center justify-between gap-4 p-4 sm:p-6`}>
          <div><h2 id="choose-title" className="font-display text-xl font-extrabold">¿Qué colección quieres abrir?</h2><div className="mt-3"><CollectionChoice selected={prefs.active} onChoose={i => change('active', i)}/></div></div>
          <button className={softButton} onClick={() => navigate('library')}><Icon name="grid" size={17}/> Ver mi colección <Icon name="arrow" size={15}/></button>
        </section>
      </>}
    </main> : <main className="mx-auto max-w-[1320px] px-4 pt-8 pb-9 sm:px-8">
      <div className="flex flex-wrap justify-between gap-2"><button className={softButton} onClick={() => navigate('class')}><Icon name="back" size={17}/> {projection ? 'Volver a la pantalla grande' : 'Volver al aula'}</button>{projection && <button className={softButton} onClick={() => setProjection(false)}><Icon name="shrink" size={17}/> Salir del modo grande</button>}</div>
      <div className="mt-5 rounded-[28px] border border-[#e5d9ee] p-5 sm:p-8" style={{ background: stageBackground }}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="mb-2 flex items-center gap-2 text-sm font-extrabold tracking-[.13em] text-[#72508f] uppercase"><Icon name="spark" size={15}/> Álbum de sorpresas</p>
          <h1 ref={library} tabIndex={-1} className="font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">Mi vitrina</h1>
          <p className="mt-2 text-base font-semibold text-[#5e4b6c]">{totalOwned ? 'Pulsa un personaje descubierto para verlo saltar.' : 'Las figuras son un secreto hasta que las encuentres en una caja.'}</p></div>
          <div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-[#654687]">{totalOwned} / 60 en total</span><a className={softButton} href="#jardin"><Icon name="landscape" size={17}/> Ir al jardín</a></div>
        </div>
      </div>
      <section className={`${card} mt-5 p-4 sm:p-6`} aria-label="Estantes de la vitrina">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CollectionChoice selected={shelf} onChoose={setShelf}/>
          <span aria-live="polite" className="rounded-full bg-[#f1e9f7] px-3 py-2 text-sm font-extrabold text-[#654687]">{ownedHere} / 20 encontrados</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-x-2.5 gap-y-5 rounded-2xl border border-[#e8dcef] bg-[#f6f0f8] p-3 sm:grid-cols-4 sm:gap-x-3 sm:p-4 lg:grid-cols-5">
          {collections[shelf].characters.map((name, index) => <div key={`${shelf}-${index}`} className="grid min-w-0 border-b-[5px] border-[#c9acd4] shadow-[0_5px_0_#e8dcec]"><ShelfPrize collection={shelf} index={index} name={name} count={prefs.owned[prizeKey(shelf, index)] ?? 0}/></div>)}
        </div>
      </section>
      <Garden owned={prefs.owned} park={prefs.park} onMove={moveFigure}/>
      <footer className="mt-6 text-center text-sm font-semibold text-[#65566e]">Caja Calma · Tu colección se guarda en este navegador.</footer>
    </main>}

    <dialog ref={dialog} onCancel={e => { e.preventDefault(); if (modal === 'reveal') leaveReveal('class'); else setModal(null) }} className={`m-auto max-h-[calc(100dvh_-_2rem)] overflow-auto border text-[#30233c] backdrop:bg-[#2a193d80] ${modal === 'reveal' ? 'h-[100dvh] max-h-none w-full max-w-none border-0 bg-[#201333]' : 'w-[calc(100%_-_2rem)] max-w-[540px] rounded-[26px] border-[#eee4f4] bg-white p-5 shadow-2xl sm:p-7'}`} aria-labelledby="dialog-title">
      {modal === 'settings' && <>
        <div className="mb-4 flex items-center justify-between gap-2"><h2 id="dialog-title" className="font-display text-2xl font-extrabold">Ajustes del aula</h2><button className={`${softButton} w-11 px-0`} onClick={() => setModal(null)} aria-label="Cerrar ajustes"><Icon name="close"/></button></div>
        <div className="space-y-5">
          <section className="rounded-2xl border border-[#eae1ef] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-display text-lg font-extrabold">Medidor de ruido</h3><button className={softButton} disabled={micBusy} onClick={() => void toggleMic()}><Icon name={mic ? 'mic' : 'noMic'} size={17}/>{micBusy ? 'Solicitando permiso…' : mic ? 'Desactivar' : 'Activar micrófono'}</button></div>
            <p className="mt-2 text-sm text-[#604e6b]">Pulsa Activar micrófono y permite el acceso cuando te lo pida el navegador. El medidor usa el sonido real del aula, sin grabarlo ni reproducirlo. El límite del modo seleccionado es {threshold}%.</p>
            {micError && <p role="alert" className="mt-2 text-sm font-bold text-[#8b382b]">{micError}</p>}
            <label className="mt-2 flex min-h-11 items-center gap-2 text-sm font-bold"><input type="checkbox" checked={prefs.meter} onChange={e => change('meter', e.target.checked)} className="size-5 accent-[#67498a]"/>Mostrar en pantalla</label>
            <p className="mb-2 text-sm font-bold">{mic ? `Volumen actual: ${volume}%` : 'Volumen actual: sin micrófono'}</p>{volumeBar}
            <div className="mt-4 grid gap-2 sm:grid-cols-3">{presets.map((item, i) => <button key={item.name} className={`min-h-11 rounded-xl border px-2 py-2 text-sm ${i === prefs.preset ? 'border-[#cdb5e0] bg-[#efe6f8]' : 'border-[#eae1ef] bg-white'}`} onClick={() => change('preset', i)} aria-pressed={prefs.preset === i}><strong className="block">{item.name}</strong>{item.help}</button>)}</div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><div><h4 className="text-sm font-extrabold">Calibración</h4><p className="text-sm text-[#604e6b]">{calibrating ? 'Mantén el aula en calma durante 2 segundos.' : 'Ajusta el medidor al ruido de fondo del aula.'}</p></div><button className={softButton} disabled={!mic || calibrating} onClick={() => void calibrate()}>{calibrating ? 'Calibrando…' : 'Calibrar'}</button></div>
            <label className="mt-4 block text-sm font-extrabold">Cuando hay demasiado ruido<select className="mt-1 block min-h-11 w-full rounded-xl border border-[#e4daec] bg-[#faf7fc] px-2 text-sm font-semibold" value={prefs.penalty} onChange={e => change('penalty', e.target.value as Preferences['penalty'])}><option value="add">Añadir 1 minuto y mostrar aviso</option><option value="reset">Reiniciar el tiempo y mostrar aviso</option></select></label>
          </section>
          <section><h3 className="font-display text-lg font-extrabold">Fondo de pantalla</h3>{bgChoices}</section>
          <label className="flex min-h-11 items-center gap-2 font-bold"><input type="checkbox" checked={prefs.muted} onChange={e => change('muted', e.target.checked)} className="size-5 accent-[#67498a]"/>Silenciar efectos de sonido</label>
          <section className="rounded-2xl border border-[#ead2cc] bg-[#fff8f5] p-4">
            <h3 className="font-display text-lg font-extrabold text-[#7c3027]">Empezar la colección de cero</h3>
            <p className="mt-1 text-sm text-[#674a53]">Borra los personajes, los repetidos y sus posiciones en el jardín en este navegador.</p>
            <button className={`${softButton} mt-3 text-[#7c3027]`} onClick={() => setModal('clear')}>Reiniciar colección</button>
          </section>
        </div>
      </>}
      {modal === 'background' && <>
        <div className="flex items-center justify-between gap-3"><h2 id="dialog-title" className="font-display text-2xl font-extrabold">Fondo de pantalla</h2><button className={`${softButton} w-11 px-0`} onClick={() => setModal(null)} aria-label="Cerrar fondos"><Icon name="close"/></button></div>
        <div aria-hidden="true" className="mt-3 h-25 overflow-hidden rounded-2xl border border-[#e5d9ee]" style={{ background: stageBackground }}><BoxArt ready={false} cracked={false} sad={false} bamboo={prefs.active === 0} blue={prefs.active === 2}/></div>
        {bgChoices}
      </>}
      {modal === 'time' && <form onSubmit={e => { e.preventDefault(); applyTime() }}>
        <h2 id="dialog-title" className="font-display text-2xl font-extrabold">Editar tiempo del reto</h2>
        <p id="time-help" className="mt-2 text-sm text-[#604e6b]">El nuevo tiempo reemplaza al restante. Puedes poner 0,5 para 30 segundos.</p>
        <label className="mt-4 block text-sm font-extrabold">Minutos<input autoFocus type="number" inputMode="decimal" min=".5" max="120" step="any" required aria-describedby="time-help" value={minutes} onChange={e => setMinutes(e.target.value)} className="mt-1 block min-h-11 w-full rounded-xl border border-[#e4daec] bg-[#faf7fc] px-3 text-base"/></label>
        <div className="mt-5 flex flex-wrap justify-end gap-2"><button type="button" className={softButton} onClick={() => setModal(null)}>Cancelar</button><button className={primary} type="submit" disabled={finish}>Aplicar tiempo</button></div>
      </form>}
      {(modal === 'reset' || modal === 'confirm') && <>
        <h2 id="dialog-title" className="font-display text-2xl font-extrabold">{modal === 'reset' ? '¿Reiniciar el temporizador?' : 'Confirma el reinicio'}</h2>
        <p className="mt-2 text-[#604e6b]">{modal === 'reset' ? 'Se perderá el progreso de esta ronda. Tu colección no cambia.' : 'El temporizador volverá al tiempo configurado y quedará en pausa.'}</p>
        <div className="mt-5 flex flex-wrap justify-end gap-2"><button data-safe-action className={softButton} onClick={() => setModal(null)}>Cancelar</button><button className={primary} onClick={() => modal === 'reset' ? setModal('confirm') : reset()}>{modal === 'reset' ? 'Continuar' : 'Sí, reiniciar'}</button></div>
      </>}
      {(modal === 'clear' || modal === 'clear-confirm') && <>
        <h2 id="dialog-title" className="font-display text-2xl font-extrabold">{modal === 'clear' ? '¿Empezar desde cero?' : '¿Borrar la colección definitivamente?'}</h2>
        <p className="mt-2 text-[#604e6b]">{modal === 'clear' ? 'Se eliminarán los personajes de las tres colecciones y todas las figuras del jardín.' : 'No se puede deshacer. El temporizador y los demás ajustes no cambiarán.'}</p>
        <div className="mt-5 flex flex-wrap justify-end gap-2"><button data-safe-action className={softButton} onClick={() => setModal('settings')}>Cancelar</button><button className="min-h-11 rounded-xl bg-[#8b3c33] px-4 font-extrabold text-white hover:bg-[#74322d]" onClick={() => {
          if (modal === 'clear') { setModal('clear-confirm'); return }
          setPrefs(p => ({ ...p, owned: {}, park: {} })); setReward(null); setStep(0); setModal('settings')
        }}>{modal === 'clear' ? 'Continuar' : 'Sí, borrar todo'}</button></div>
      </>}
      {modal === 'reveal' && reward && <div className="relative isolate grid min-h-[100dvh] place-items-center overflow-hidden px-4 py-8 text-center text-white">
        <RevealBackdrop rank={rank}/>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 flex motion-reduce:hidden">
          <div style={{ background: theme.night }} className="h-full w-1/2 origin-left border-r border-white/30 animate-[curtain_.85s_.18s_cubic-bezier(.75,0,.2,1)_both]"/>
          <div style={{ background: theme.night }} className="h-full w-1/2 origin-right border-l border-white/30 animate-[curtain_.85s_.18s_cubic-bezier(.75,0,.2,1)_both]"/>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute top-[45%] left-1/2 z-30 h-[min(50vh,370px)] w-[min(100vw,650px)] -translate-x-1/2 -translate-y-1/2 animate-[launch_.85s_ease-in-out_both] motion-reduce:hidden">
          <BoxArt ready cracked sad={false} bamboo={reward.collection === 0} blue={reward.collection === 2}/>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute top-[45%] left-1/2 z-20 size-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#ffe9b5] shadow-[0_0_35px_#ffe0a888,inset_0_0_30px_#ffe0a855] animate-[shockwave_.85s_.48s_ease-out_both] motion-reduce:hidden"/>
        {tierOf(reward.index) >= 1 && <div aria-hidden="true" className="pointer-events-none absolute top-[45%] left-1/2 z-20 size-[53vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#faf0ff] animate-[shockwave_1s_.65s_ease-out_both] motion-reduce:hidden"/>}
        {rank >= 2 && <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">{Array.from({ length: rank === 3 ? 30 : 16 }, (_, i) => <span key={i} className="absolute animate-[star-rise_3.6s_ease-in-out_both]" style={{ left: `${(i * 31 + 7) % 100}%`, top: `${(i * 23 + 15) % 100}%`, animationDelay: `${.65 + (i % 11) * .065}s`, color: revealPalettes[rank].lights[i % 3] }}>✦</span>)}</div>}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">{Array.from({ length: [12, 24, 42, 66][rank] }, (_, i) => <span className="absolute top-[45%] left-1/2 motion-safe:animate-[firework_1.45s_ease-out_both] motion-reduce:hidden" key={i} style={{ animationDelay: `${.52 + i % 8 * .065}s`, rotate: `${i * 137.5}deg`, fontSize: `${12 + i % 5 * (4 + rank * 2)}px`, color: ['#fff4d8','#ffd58d','#efbaf6','#c9f8ef','#99caff','#ff9cb9'][i % (2 + rank + Number(rank === 3))] }}>{i % 3 ? '✦' : '◆'}</span>)}</div>
        <div className="relative z-10 flex w-full max-w-xl flex-col items-center motion-safe:animate-[arrive_.75s_.62s_both]">
          <span className="rounded-full border border-white/50 bg-[#201333] px-4 py-2 text-sm font-extrabold tracking-[.18em] uppercase" style={{ color: prizeTier.bg }}>{prizeTier.icon} {prizeTier.name}</span>
          <div className="relative h-[clamp(11rem,42vh,24rem)] w-full max-w-[470px]">
            <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-white/30 motion-safe:animate-[halo_2.25s_ease-in-out_2]" style={{ background: `radial-gradient(ellipse, ${revealPalettes[rank].lights[0]}66, transparent 70%)` }}/>
            <PrizeArt collection={reward.collection} index={reward.index} dance/>
          </div>
          <h2 id="dialog-title" className="font-display text-4xl font-extrabold tracking-tight [text-shadow:0_2px_12px_#211432] sm:text-6xl">{collections[reward.collection].characters[reward.index]}</h2>
          <p className="mt-3 rounded-full bg-[#201333] px-3 py-1.5 text-base font-semibold">{reward.count > 1 ? `×${reward.count} en tu colección` : '¡Nuevo personaje en tu colección!'}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button className="flex min-h-12 items-center gap-2 rounded-xl border border-white/50 bg-[#201333] px-4 font-extrabold text-white hover:bg-[#3c285c]" onClick={() => leaveReveal('library')}><Icon name="grid" size={17}/> Ver colección</button>
            <button className="min-h-12 rounded-xl bg-[#fff5e8] px-6 font-extrabold text-[#452957] hover:bg-white" onClick={() => leaveReveal('class')}>Listo</button>
          </div>
        </div>
      </div>}
    </dialog>
  </div>
}

const revealPalettes = [
  { base: '#0c2621', center: '#1c5848', lights: ['#a7ffcf', '#48d7a3', '#53a98b'], speed: 4.5 },
  { base: '#0a1938', center: '#215b97', lights: ['#92ecff', '#348dff', '#6e72ee'], speed: 4.1 },
  { base: '#220d3e', center: '#663086', lights: ['#f3b0ff', '#d653e1', '#725cff'], speed: 3.7 },
  { base: '#321b24', center: '#854c29', lights: ['#ffe59b', '#ff68b2', '#69eeff'], speed: 3.3 },
]

function RevealBackdrop({ rank }: { rank: number }) {
  const { base, center, lights: [hot, glow, trail], speed } = revealPalettes[rank]
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" style={{ background: `radial-gradient(ellipse at 50% 39%, ${center}, ${base} 76%)` }}>
    <div className="absolute inset-[-40%] motion-safe:animate-[reveal-sky_ease-in-out_both]" style={{
      animationDuration: `${speed}s`,
      background: `radial-gradient(ellipse at 33% 48%, ${glow}cc, transparent 46%), radial-gradient(ellipse at 67% 53%, ${trail}b3, transparent 44%), radial-gradient(ellipse at 53% 26%, ${hot}99, transparent 39%)`,
    }}/>
    <div className="absolute inset-[-26%] motion-safe:animate-[reveal-wash_ease-out_both]" style={{
      animationDuration: `${speed}s`,
      background: `radial-gradient(ellipse at 70% 55%, ${hot}88, transparent 49%), radial-gradient(ellipse at 30% 55%, ${trail}aa, transparent 48%)`,
    }}/>
    {rank >= 1 && <div className="absolute top-[42%] left-1/2 size-[188vmax] -translate-x-1/2 -translate-y-1/2 mask-[radial-gradient(circle,transparent_6%,black_22%,transparent_66%)] motion-safe:animate-[reveal-rays_ease-out_both]" style={{
      animationDuration: `${speed}s`,
      background: `repeating-conic-gradient(from 20deg, transparent 0deg 18deg, ${hot}55 21deg, ${glow}22 25deg, transparent 30deg 42deg)`,
    }}/>}
    {rank === 3 && <div className="absolute inset-[-25%] bg-[conic-gradient(from_215deg_at_50%_45%,#ffd2624d,#ff67c84d,#8f74ff4d,#59ffdf4d,#ffd2624d)] motion-safe:animate-[legendary-spectrum_4.2s_ease-out_both]"/>}
    <div className="absolute inset-0 bg-[linear-gradient(0deg,#120e23e6,transparent_68%),radial-gradient(ellipse_at_50%_42%,transparent_30%,#120e2366_100%)]"/>
  </div>
}
