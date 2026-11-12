type Variant = 'app' | 'inverse' | 'symbol'

const symbol = (
  <>
    <path
      d="M50 5L89 27.5V72.5L50 95L11 72.5V27.5Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="7"
      strokeLinejoin="round"
    />
    <path
      d="M59 20L65.5 -6L72 20Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M30 72V28H39L61 56V38L65.5 26L70 38V72H61L39 44V72Z" fill="var(--nb-cut)" />
  </>
)

export function NutBoldMark({
  variant = 'app',
  className = 'h-9 w-9',
  title = 'NutBold',
}: {
  variant?: Variant
  className?: string
  title?: string
}) {
  if (variant === 'symbol') {
    return (
      <svg viewBox="0 -8 100 108" className={className} role="img" aria-label={title}>
        <title>{title}</title>
        {symbol}
      </svg>
    )
  }

  const app = variant === 'app'
  return (
    <span
      className={`inline-grid shrink-0 place-items-center overflow-hidden rounded-[22.4%] ${className}`}
      style={{
        background: app ? '#FE5E20' : '#1A110E',
        color: app ? '#FFFFFF' : '#FE5E20',
        ['--nb-cut' as string]: app ? '#FE5E20' : '#FFFFFF',
      }}
    >
      <svg viewBox="0 -8 100 108" className="h-[62%] w-[62%]" aria-hidden>
        {symbol}
      </svg>
      <span className="sr-only">{title}</span>
    </span>
  )
}
