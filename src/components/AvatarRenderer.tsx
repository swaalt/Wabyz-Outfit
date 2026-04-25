import type { AvatarConfig, Garment } from '@/models/types'

interface AvatarRendererProps {
  config: AvatarConfig
  garments?: Garment[]
  size?: number
}

const skinColors: Record<string, string> = {
  light: '#FFE0BD',
  medium: '#D4956A',
  dark: '#8D5524',
}

const hairColors: Record<string, string> = {
  black: '#1A1A1A',
  brown: '#6B3A2A',
  blonde: '#D4A017',
  red: '#B22222',
  gray: '#808080',
  white: '#F5F5F5',
}

const colorNameToHex = (colorName: string): string => {
  const colorMap: Record<string, string> = {
    black: '#1A1A1A',
    white: '#F5F5F5',
    gray: '#808080',
    grey: '#808080',
    red: '#E53935',
    blue: '#1E88E5',
    navy: '#1A237E',
    green: '#43A047',
    yellow: '#FDD835',
    orange: '#FB8C00',
    purple: '#8E24AA',
    pink: '#E91E63',
    brown: '#795548',
    beige: '#F5F5DC',
    cream: '#FFFDD0',
    khaki: '#C3B091',
    olive: '#808000',
    maroon: '#800000',
    teal: '#008080',
    cyan: '#00BCD4',
    gold: '#FFD700',
    silver: '#C0C0C0',
    coral: '#FF7F50',
    mint: '#98FF98',
  }
  return colorMap[colorName.toLowerCase()] ?? '#CCCCCC'
}

export const AvatarRenderer = ({ config, garments = [], size = 200 }: AvatarRendererProps) => {
  const skinColor = skinColors[config.skinTone] ?? skinColors.medium
  const hairColor = hairColors[config.hairColor as keyof typeof hairColors] ?? hairColors.black
  const eyeColor =
    config.eyes === 'blue'
      ? '#4169E1'
      : config.eyes === 'green'
        ? '#228B22'
        : '#6B3A2A'

  const torsoGarment = garments.find((g) =>
    ['t-shirt', 'shirt', 'top', 'blouse', 'sweater', 'jacket', 'blazer', 'hoodie'].includes(
      g.type.toLowerCase(),
    ),
  )
  const legsGarment = garments.find((g) =>
    ['jeans', 'pants', 'skirt', 'trousers', 'shorts', 'leggings'].includes(g.type.toLowerCase()),
  )
  const shoesGarment = garments.find((g) =>
    ['shoes', 'sneakers', 'boots', 'heels', 'sandals'].includes(g.type.toLowerCase()),
  )
  const dressGarment = garments.find((g) =>
    ['dress', 'gown', 'jumpsuit'].includes(g.type.toLowerCase()),
  )

  const torsoColor = dressGarment
    ? colorNameToHex(dressGarment.color)
    : torsoGarment
      ? colorNameToHex(torsoGarment.color)
      : '#E0E0E0'
  const legsColor = dressGarment
    ? colorNameToHex(dressGarment.color)
    : legsGarment
      ? colorNameToHex(legsGarment.color)
      : '#3A3A3A'
  const shoesColor = shoesGarment ? colorNameToHex(shoesGarment.color) : '#5A3A1A'

  return (
    <svg
      width={size}
      height={size * 1.5}
      viewBox="0 0 200 300"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block' }}
    >
      {/* Cabello (fondo) */}
      <ellipse cx="100" cy="45" rx="38" ry="42" fill={hairColor} />

      {/* Cabeza */}
      <ellipse cx="100" cy="52" rx="35" ry="38" fill={skinColor} />

      {/* Ojos */}
      <ellipse cx="88" cy="48" rx="5" ry="6" fill="white" />
      <ellipse cx="112" cy="48" rx="5" ry="6" fill="white" />
      <circle cx="89" cy="49" r="3" fill={eyeColor} />
      <circle cx="113" cy="49" r="3" fill={eyeColor} />
      <circle cx="90" cy="48" r="1" fill="black" />
      <circle cx="114" cy="48" r="1" fill="black" />

      {/* Nariz */}
      <ellipse
        cx="100"
        cy="58"
        rx="3"
        ry="4"
        fill={skinColor}
        stroke={skinColor}
        strokeWidth="1"
        opacity="0.7"
      />

      {/* Boca */}
      <path
        d="M 91 66 Q 100 72 109 66"
        stroke="#c06060"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* Cuello */}
      <rect x="91" y="87" width="18" height="14" fill={skinColor} />

      {/* Torso / Ropa superior */}
      <rect x="68" y="98" width="64" height="72" rx="8" fill={torsoColor} />

      {/* Brazos */}
      <rect x="42" y="100" width="26" height="58" rx="10" fill={torsoColor} />
      <rect x="132" y="100" width="26" height="58" rx="10" fill={torsoColor} />

      {/* Manos */}
      <ellipse cx="55" cy="162" rx="12" ry="10" fill={skinColor} />
      <ellipse cx="145" cy="162" rx="12" ry="10" fill={skinColor} />

      {/* Piernas */}
      <rect x="72" y="168" width="28" height="80" rx="8" fill={legsColor} />
      <rect x="100" y="168" width="28" height="80" rx="8" fill={legsColor} />

      {/* Zapatos */}
      <ellipse cx="86" cy="248" rx="18" ry="8" fill={shoesColor} />
      <ellipse cx="114" cy="248" rx="18" ry="8" fill={shoesColor} />
    </svg>
  )
}
