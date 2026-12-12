import { Mail } from 'lucide-react'
import { emailAddress, profile } from '../data/site'

export function Footer() {
  const email = emailAddress ? `mailto:${emailAddress}` : null

  return (
    <footer>
      {email && (
        <div className="border-t border-line px-5 py-12 text-center sm:px-8">
          <p className="text-lg text-muted">
            If you're still here, <span className="font-semibold text-fg">let's build something.</span>
          </p>
          <a href={email} className="btn-solid mt-5 px-4 py-2 text-sm">
            <Mail size={15} /> Say hello
          </a>
        </div>
      )}
      <div className="border-t border-line px-5 py-6 text-center text-xs text-faint sm:px-8">
        <p>
          Designed and built by <span className="mark text-xs">{profile.name}</span>
        </p>
        <p className="mt-1">© {new Date().getFullYear()} · Still building, still solving.</p>
      </div>
    </footer>
  )
}
