import { Hero } from '../sections/Hero'
import { Intro } from '../sections/Intro'
import { Tech } from '../sections/Tech'
import { Services } from '../sections/Services'
import { Solutions } from '../sections/Solutions'
import { Projects } from '../sections/Projects'
import { Why } from '../sections/Why'
import { Process } from '../sections/Process'
import { CtaBand } from '../components/ui/Bits'

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Tech />
      <Services />
      <Solutions />
      <Projects />
      <Why />
      <Process />
      <CtaBand prev="var(--navy)" title="Tell us what you want to build" text="Share a goal, a problem or a half-formed idea. We reply with a clear next step." />
    </>
  )
}
