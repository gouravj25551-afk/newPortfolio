import { MotionConfig } from 'framer-motion'
import { Banner } from './components/Banner'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { OpenSource } from './components/OpenSource'
import { Skills } from './components/Skills'
import { Activity } from './components/Activity'
import { Footer } from './components/Footer'
import { IndexNav } from './components/IndexNav'
import { CommandPalette } from './components/CommandPalette'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-solid focus:px-4 focus:py-2 focus:text-sm focus:text-on-solid"
      >
        Skip to content
      </a>

      <div className="mx-auto min-h-screen max-w-[720px] border-x border-line bg-surface">
        <Banner />
        <main id="main">
          <Hero />
          <Experience />
          <Projects />
          <OpenSource />
          <Skills />
          <Activity />
        </main>
        <Footer />
      </div>

      <IndexNav />
      <CommandPalette />
    </MotionConfig>
  )
}
