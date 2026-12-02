import { FiArrowUpRight } from 'react-icons/fi'
import ResponsiveImage from './components/ResponsiveImage.jsx'
import HudButton from './components/ui/HudButton.jsx'
import HudCorners from './components/ui/HudCorners.jsx'
import SectionHeading from './components/ui/SectionHeading.jsx'
import { webProjects } from './data/projects.js'

const hostOf = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

// The site's desktop screenshot in a browser frame, with its phone screenshot
// overlapping the corner. Both images come from the project's own sections.
function SiteVisual({ project }) {
  const items = project.sections.flatMap((section) => section.items)
  const desktop = items[0]
  const phone = items.find((item) => item.image.endsWith('-mobile'))

  return (
    <a
      href={`#work/${project.slug}`}
      className="web-visual group relative block pb-8 pr-6 sm:pb-12 sm:pr-10"
      data-cursor="Open"
      aria-label={`${project.title} — open case study`}
    >
      <div className="web-browser relative overflow-hidden rounded-md border border-[var(--hud-line-strong)] bg-[#070c1a] shadow-2xl shadow-black/60">
        <div className="flex items-center gap-3 border-b border-[var(--hud-line)] bg-[#0b1325] px-3 py-2 sm:px-4">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-accent-soft/40" />
            <span className="h-2 w-2 rounded-full bg-accent-soft/25" />
            <span className="h-2 w-2 rounded-full bg-accent-soft/15" />
          </span>
          <span className="min-w-0 flex-1 truncate rounded-sm bg-[#050912] px-3 py-1 text-center font-mono text-[0.68rem] tracking-[0.04em] text-muted">
            {hostOf(project.liveUrl)}
          </span>
        </div>
        <div className="aspect-[16/10] overflow-hidden">
          <ResponsiveImage
            image={desktop.image}
            alt=""
            sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
            className="web-shot h-full w-full object-cover object-top"
          />
        </div>
        <HudCorners inset />
      </div>

      {phone && (
        <div className="web-phone absolute bottom-0 right-0 w-[24%] min-w-[5.5rem] overflow-hidden rounded-[0.9rem] border border-[var(--hud-line-strong)] bg-[#070c1a] p-1 shadow-2xl shadow-black/70 sm:rounded-[1.2rem] sm:p-1.5">
          <div className="aspect-[9/19] overflow-hidden rounded-[0.65rem] sm:rounded-[0.9rem]">
            <ResponsiveImage
              image={phone.image}
              alt=""
              sizes="200px"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      )}
    </a>
  )
}

function Websites() {
  return (
    <section
      id="websites"
      className="relative scroll-mt-28 overflow-clip px-4 py-24 sm:px-6 lg:py-32"
      aria-labelledby="websites-title"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading id="websites-title" index="02" label="Web design">
            Live <span className="editorial-accent font-normal">Websites</span>
          </SectionHeading>
          <p className="max-w-md text-copy lg:text-right">
            Responsive websites I designed. Open a case study for the page
            sections, or visit the live site.
          </p>
        </div>

        {/* Both sites side by side: frames on top, details underneath. */}
        <ol className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-16 md:grid-cols-2 md:gap-10 lg:mt-16 lg:gap-14">
          {webProjects.map((project, index) => {
            return (
              <li key={project.slug} className="flex min-w-0 flex-col">
                <SiteVisual project={project} />

                <div className="mt-6 flex flex-1 flex-col">
                  <p className="eyebrow flex items-center gap-3">
                    <span className="font-mono text-cyan">{String(index + 1).padStart(2, '0')}</span>
                    <span aria-hidden="true" className="hud-hairline w-10" />
                    {project.type}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-copy">{project.summary}</p>
                  <p className="mt-4 font-mono text-xs tracking-[0.04em] text-muted">
                    {hostOf(project.liveUrl)}
                  </p>
                  {/* mt-auto keeps both cards' buttons on one line */}
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <HudButton href={`#work/${project.slug}`} variant="primary">
                      View case study
                    </HudButton>
                    <HudButton href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      Visit live site
                      <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </HudButton>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default Websites
