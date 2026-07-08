const sizeClasses = {
  xs: 'h-6',
  sm: 'h-7',
  md: 'h-8',
  lg: 'h-10',
} as const

const sources = {
  full: 'logo-long2.png',
  icon: 'logo.png',
} as const

interface LogoProps {
  size?: keyof typeof sizeClasses
  variant?: keyof typeof sources
}

function Logo({ size = 'md', variant = 'full' }: LogoProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}${sources[variant]}`}
      alt="Rideli"
      draggable={false}
      className={`${sizeClasses[size]} object-contain`}
    />
  )
}

export default Logo
