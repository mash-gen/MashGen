// Light mode shows the black-background mark; night (dark) mode shows the white-background mark.
// Visibility is switched in CSS (see .logo-dark / .logo-light in src/index.css).
const Logo = ({ className = 'h-9 w-9 object-contain' }) => (
  <>
    <img src="/mashgen-mark-v2.png" alt="MashGen" className={`logo-light ${className}`} />
    <img src="/mashgen-mark-dark.png" alt="" aria-hidden="true" className={`logo-dark ${className}`} />
  </>
)

export default Logo
