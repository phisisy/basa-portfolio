import { Hero } from "../components/sections/Hero"
import { Services } from "../components/sections/Services"
import { Projects } from "../components/sections/Projects"
import { ProofOfWork } from "../components/sections/ProofOfWork"
import { TechStack } from "../components/sections/TechStack"
import { WhyWorkWithMe } from "../components/sections/WhyWorkWithMe"
import { HowIWork } from "../components/sections/HowIWork"
import { Experience } from "../components/sections/Experience"
import { Certifications } from "../components/sections/Certifications"
import { About } from "../components/sections/About"
import { NeedASolution } from "../components/sections/NeedASolution"
import { Contact } from "../components/sections/Contact"

// Information architecture:
// Hero (who) -> Services (what I can build) -> Projects (show, don't tell)
// -> Proof of Work (evidence behind the claims) -> TechStack (how) ->
// Why Work With Me (client-benefit framing) -> How I Work (process) ->
// Experience -> Certifications -> About (closing personal note) ->
// Need a Digital Solution (CTA) -> Contact.
//
// The former standalone "Stats" strip was removed: Proof of Work now covers
// the same ground with real evidence attached, so the strip became a
// redundant repeat of the same three or four claims.
export const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <Projects />
      <ProofOfWork />
      <TechStack />
      <WhyWorkWithMe />
      <HowIWork />
      <Experience />
      <Certifications />
      <About />
      <NeedASolution />
      <Contact />
    </>
  )
}
