const sizeClasses = {
  sm: 'h-7',
  md: 'h-8',
  lg: 'h-10',
} as const

interface LogoProps {
  size?: keyof typeof sizeClasses
}

function Logo({ size = 'md' }: LogoProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}logo-long2.png`}
      alt="Rideli"
      draggable={false}
      className={`${sizeClasses[size]} object-contain`}
    />
  )
}

export default Logo
