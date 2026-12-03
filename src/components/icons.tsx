interface IconProps {
  size?: number
  className?: string
}

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true
})

export const LeafIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M20 4C10.5 4 4.5 10 4 20c10-.5 16-6.5 16-16Z" />
    <path d="M4.5 19.5C10 14 14 10 19.5 4.5" />
  </svg>
)

export const DropIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M12 3c-4 6-7 9.5-7 13a7 7 0 0 0 14 0c0-3.5-3-7-7-13Z" />
    <path d="M9 16a3 3 0 0 0 3 3" />
  </svg>
)

export const PersonIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}>
    <circle cx="12" cy="7" r="3.2" />
    <path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
  </svg>
)

export const LotusIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M12 4c2 3 2 6 0 8.5C10 10 10 7 12 4Z" />
    <path d="M5 9c3 .8 5 2.8 6 6-3.2 0-6-2.2-6-6Z" />
    <path d="M19 9c-3 .8-5 2.8-6 6 3.2 0 6-2.2 6-6Z" />
    <path d="M4 17c2.2 1.8 5 2.8 8 2.8s5.8-1 8-2.8" />
  </svg>
)

export const ArrowIcon = ({ size = 16, className }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M4 12h15" />
    <path d="m13 6 6 6-6 6" />
  </svg>
)

export const PlusIcon = ({ size = 18, className }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const CheckIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="m4.5 12.5 5.5 5.5L20 6.5" />
  </svg>
)

export const InfoIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 11v5M12 7.8v.2" />
  </svg>
)

export const PhoneIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M5 4h4l1.5 4.5L8 10a12 12 0 0 0 6 6l1.5-2.5L20 15v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
)

export const PinIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

export const ClockIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7v5l3.5 2" />
  </svg>
)

export const WhatsAppIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
    <path
      d="M9 8.5c.3 2.6 3.9 6.2 6.5 6.5l1-1.4 1.6 1c-.5 1.4-2 1.9-3.5 1.3-2.6-1-5.5-3.9-6.5-6.5-.6-1.5-.1-3 1.3-3.5l1 1.6Z"
      fill="currentColor"
      stroke="none"
    />
  </svg>
)

export const ShareIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}>
    <circle cx="6" cy="12" r="2.5" />
    <circle cx="17" cy="6" r="2.5" />
    <circle cx="17" cy="18" r="2.5" />
    <path d="m8.3 10.8 6.4-3.6M8.3 13.2l6.4 3.6" />
  </svg>
)