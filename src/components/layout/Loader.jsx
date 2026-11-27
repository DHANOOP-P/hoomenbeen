import BrandLogo from '../ui/BrandLogo'

export default function Loader({ leaving }) {
  return (
    <div
      className={`fixed inset-0 z-[100] grid place-items-center bg-paper text-ink transition-opacity duration-500 ${leaving ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Hoomenbeen"
    >
      <div className="flex w-64 flex-col items-center">
        <BrandLogo className="h-10" />
        <div className="mt-8 h-px w-full overflow-hidden bg-stone">
          <div className="loader-bar h-full bg-ink" />
        </div>
      </div>
    </div>
  )
}
