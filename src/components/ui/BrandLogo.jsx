export default function BrandLogo({ className = '', inverted = false }) {
  return (
    <img
      src="/brand/logo.png"
      alt="Hoomenbeen"
      className={`w-auto object-contain ${inverted ? 'brightness-0 invert' : ''} ${className}`}
    />
  )
}
