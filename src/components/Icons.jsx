import React from 'react'

const baseProps = (size) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg'
})

const Svg = ({ children, size = 24, className, ...rest }) => (
  <svg {...baseProps(size)} className={className} {...rest}>
    {children}
  </svg>
)

const stroke = {
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}

export const Search = (props) => (
  <Svg {...props}>
    <circle cx="11" cy="11" r="7" {...stroke} />
    <line x1="16.65" y1="16.65" x2="21" y2="21" {...stroke} />
  </Svg>
)

export const Menu = (props) => (
  <Svg {...props}>
    <line x1="3" y1="6" x2="21" y2="6" {...stroke} />
    <line x1="3" y1="12" x2="21" y2="12" {...stroke} />
    <line x1="3" y1="18" x2="21" y2="18" {...stroke} />
  </Svg>
)

export const X = (props) => (
  <Svg {...props}>
    <line x1="18" y1="6" x2="6" y2="18" {...stroke} />
    <line x1="6" y1="6" x2="18" y2="18" {...stroke} />
  </Svg>
)

export const Home = (props) => (
  <Svg {...props}>
    <path d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-10.5z" {...stroke} />
  </Svg>
)

export const TrendingUp = (props) => (
  <Svg {...props}>
    <polyline points="3 17 9 11 13 15 21 7" {...stroke} />
    <polyline points="21 12 21 7 16 7" {...stroke} />
  </Svg>
)

export const Grid3x3 = (props) => (
  <Svg {...props}>
    <rect x="3" y="3" width="6" height="6" rx="1" {...stroke} />
    <rect x="9" y="3" width="6" height="6" rx="1" {...stroke} />
    <rect x="15" y="3" width="6" height="6" rx="1" {...stroke} />
    <rect x="3" y="9" width="6" height="6" rx="1" {...stroke} />
    <rect x="9" y="9" width="6" height="6" rx="1" {...stroke} />
    <rect x="15" y="9" width="6" height="6" rx="1" {...stroke} />
    <rect x="3" y="15" width="6" height="6" rx="1" {...stroke} />
    <rect x="9" y="15" width="6" height="6" rx="1" {...stroke} />
    <rect x="15" y="15" width="6" height="6" rx="1" {...stroke} />
  </Svg>
)

export const Bookmark = (props) => (
  <Svg {...props}>
    <path d="M6 3h12a1 1 0 0 1 1 1v18l-7-4-7 4V4a1 1 0 0 1 1-1z" {...stroke} />
  </Svg>
)

export const Phone = (props) => (
  <Svg {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.86.32 1.7.59 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.58-1.11a2 2 0 0 1 2.11-.45c.8.27 1.64.47 2.5.59A2 2 0 0 1 22 16.92z" {...stroke} />
  </Svg>
)

export const Play = (props) => (
  <Svg {...props}>
    <polygon points="9 7 19 12 9 17 9 7" {...stroke} />
  </Svg>
)

export const Pause = (props) => (
  <Svg {...props}>
    <rect x="7" y="6" width="3" height="12" rx="1" {...stroke} />
    <rect x="14" y="6" width="3" height="12" rx="1" {...stroke} />
  </Svg>
)

export const Info = (props) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="10" {...stroke} />
    <line x1="12" y1="16" x2="12" y2="12" {...stroke} />
    <line x1="12" y1="8" x2="12.01" y2="8" {...stroke} />
  </Svg>
)

export const Plus = (props) => (
  <Svg {...props}>
    <line x1="12" y1="5" x2="12" y2="19" {...stroke} />
    <line x1="5" y1="12" x2="19" y2="12" {...stroke} />
  </Svg>
)

export const Check = (props) => (
  <Svg {...props}>
    <polyline points="20 6 9 17 4 12" {...stroke} />
  </Svg>
)

export const Clock = (props) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="10" {...stroke} />
    <polyline points="12 6 12 12 16 14" {...stroke} />
  </Svg>
)

export const Star = (props) => (
  <Svg {...props}>
    <polygon points="12 2 15 9 22 9 16.5 13.5 18.5 21 12 16.9 5.5 21 7.5 13.5 2 9 9 9 12 2" {...stroke} />
  </Svg>
)

export const Volume2 = (props) => (
  <Svg {...props}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" {...stroke} />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" {...stroke} />
    <path d="M18.5 5.5a9 9 0 0 1 0 13" {...stroke} />
  </Svg>
)

export const Maximize = (props) => (
  <Svg {...props}>
    <polyline points="15 3 21 3 21 9" {...stroke} />
    <polyline points="9 21 3 21 3 15" {...stroke} />
    <line x1="21" y1="3" x2="14" y2="10" {...stroke} />
    <line x1="3" y1="21" x2="10" y2="14" {...stroke} />
  </Svg>
)

export const SkipBack = (props) => (
  <Svg {...props}>
    <polygon points="19 20 9 12 19 4 19 20" {...stroke} />
    <line x1="5" y1="5" x2="5" y2="19" {...stroke} />
  </Svg>
)

export const SkipForward = (props) => (
  <Svg {...props}>
    <polygon points="5 4 15 12 5 20 5 4" {...stroke} />
    <line x1="19" y1="5" x2="19" y2="19" {...stroke} />
  </Svg>
)

export const Facebook = (props) => (
  <Svg {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2z" {...stroke} />
  </Svg>
)

export const Twitter = (props) => (
  <Svg {...props}>
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 12 8v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" {...stroke} />
  </Svg>
)

export const Instagram = (props) => (
  <Svg {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" {...stroke} />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" {...stroke} />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" {...stroke} />
  </Svg>
)

export const Youtube = (props) => (
  <Svg {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29.94 29.94 0 0 0 1 12a29.94 29.94 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29.94 29.94 0 0 0 23 12a29.94 29.94 0 0 0-.46-5.58z" {...stroke} />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" {...stroke} />
  </Svg>
)

export const Mail = (props) => (
  <Svg {...props}>
    <path d="M4 4h16v16H4V4z" {...stroke} />
    <polyline points="22 6 12 13 2 6" {...stroke} />
  </Svg>
)

export const MapPin = (props) => (
  <Svg {...props}>
    <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0z" {...stroke} />
    <circle cx="12" cy="10" r="3" {...stroke} />
  </Svg>
)

export const ArrowUp = (props) => (
  <Svg {...props}>
    <line x1="12" y1="19" x2="12" y2="5" {...stroke} />
    <polyline points="5 12 12 5 19 12" {...stroke} />
  </Svg>
)

export const Trash2 = (props) => (
  <Svg {...props}>
    <polyline points="3 6 5 6 21 6" {...stroke} />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" {...stroke} />
    <path d="M10 11v6" {...stroke} />
    <path d="M14 11v6" {...stroke} />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" {...stroke} />
  </Svg>
)
