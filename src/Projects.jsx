import {
  absoluteError, clips, countAtError, earlierWork, meanError, pageToFrame, study, wasteScope,
} from './data'
import { ExternalLink, Icon } from './uiComponents'
import TrackExample from './TrackExample'

function CountFigure() {
  return (
    <figure className="evidence">
      <figcaption>
        Count error by clip
        <ExternalLink href={wasteScope.counts} context="WasteScope">Count data</ExternalLink>
      </figcaption>
      <p className="key-result">Mean absolute count error was <strong>{meanError.toFixed(2)} containers per clip</strong> across <span className="whitespace-nowrap">{clips.length} held-out clips.</span></p>
      <p>Predicted − reference count · clips in source order</p>
      <div className="plot" aria-hidden="true">
        {clips.map(({ id, error }, index) => (
          <div key={id} className="position">
            <div className={'bar ' + (error < 0 ? 'below' : '')}
              style={{ height: Math.abs(error) * 25 }}>
              <span>{error > 0 ? '+' : ''}{error}</span>
            </div>
            <span>{String(index + 1).padStart(2, '0')}</span>
          </div>
        ))}
      </div>
      <ol className="sr-only">
        {clips.map(clip => (
          <li key={clip.id}>
            Clip {clip.id}, reference {clip.reference}, predicted {clip.predicted}, error {clip.error}.
          </li>
        ))}
      </ol>
      <p className="distribution">
        <span><b>{countAtError(0)}</b> exact</span>
        <span><b>{countAtError(1)}</b> off by one</span>
        <span><b>{countAtError(2)}</b> off by two</span>
      </p>
      <p className="finding">
        On clip <strong>0124_1</strong>, WasteScope matched the reference count of five containers,
        yet IDF1 was just <strong>9.84%</strong>. That’s why I measure identity tracking
        separately from counting.
      </p>
    </figure>
  )
}

function VerificationFigure() {
  return (
    <figure className="evidence">
      <figcaption>
        Verdict vs. evidence
        <ExternalLink href={pageToFrame.cases} context="PageToFrame">Case reports</ExternalLink>
      </figcaption>
      <p>{study.cases} controlled cases · {study.guides} authored guides · {study.clips} clips</p>
      {[
        ['Correct verdict', study.correct],
        ['Passed every evidence check', study.supported],
      ].map(([label, score]) => (
        <div key={label} className="measure">
          <p>{label} <strong>{score}/{study.cases}</strong></p>
          <div className="segments" aria-hidden="true">
            {Array.from({ length: study.cases }, (_, i) =>
              <span key={i} className={i < score ? 'pass' : ''} />
            )}
          </div>
        </div>
      ))}
      <p className="finding">In three cases the verdict was right, but the evidence didn’t prove that a rule was absent.</p>
    </figure>
  )
}

function WasteDetails() {
  return (
    <>
      <p><b>Detection.</b> YOLO26n reached 92.21% macro F1 on the StreetView-Waste test set.</p>
      <p><b>Tracking.</b> I reconnect interrupted BoT-SORT tracks and filter out short tracks.
        I divided the sum of absolute count errors ({absoluteError}) by the number of clips ({clips.length}).
        Across the test set, HOTA was 66.27% and IDF1 was 78.31%.</p>
      <p><b>Overflow segmentation.</b> I fused full-image masks with masks from cropped regions.
        Validation mask AP rose from 27.75% to 36.50%. On the separate held-out test set,
        mask AP was 27.37%. The model still misses some overflows.</p>
      <p><b>Demo.</b> My FastAPI app processes video offline on an on-demand NVIDIA L4 GPU
        on Modal. It exports annotated media and JSON or CSV files.</p>
    </>
  )
}

function VerificationDetails() {
  return (
    <>
      <p><b>PDF and video checks.</b> I use Qwen3-VL-2B-Instruct for both calls.
        SigLIP2 selects video segments and Grounding DINO helps locate objects for color checks.
        A verdict can be Match, Mismatch or Insufficient evidence. I also check that the cited
        page and video interval support it.</p>
      <p><b>Replay.</b> The public demo shows recorded predictions. Live uploads require access to a separate service.</p>
      <p><b>NExT-GQA.</b> I trained the QLoRA adapter on 1,000 questions and used it only
        for this video QA benchmark. Grounded QA rose from 27.59% to 31.10%.</p>
    </>
  )
}

function VideoBenchmark() {
  return (
    <section className="benchmark">
      <h4>
        <ExternalLink href={pageToFrame.benchmark} context={pageToFrame.name}>
          Video QA benchmark · NExT-GQA
        </ExternalLink>
      </h4>
      <p>With the same retrieved frames, QLoRA improved answer accuracy
        from <strong>63.87% to 70.12%</strong> across 656 questions on <span className="whitespace-nowrap">120 held-out videos.</span></p>
    </section>
  )
}

function Project({ project, result, illustration, figure, benchmark, children }) {
  return (
    <article className="project paired" id={project.id} aria-label={project.name}>
      <div className="story">
        <h3><span className="eyebrow">{project.number}</span>{project.name}</h3>
        <p className="subject">{project.subject}</p>
        <p>{project.description}</p>
        {project.decision && <p>{project.decision}</p>}
        <p className="key-result">{result}</p>
        <div className="links">
          <ExternalLink href={project.code} context={project.name}>Code</ExternalLink>
          <ExternalLink href={project.demo} context={project.name}>{project.demoLabel}</ExternalLink>
          {project.reports && <ExternalLink href={project.reports} context={project.name}>Reports</ExternalLink>}
        </div>
        {illustration}
      </div>
      {figure}
      {benchmark}
      <details>
        <summary>Method and limitations <span className="sr-only">for {project.name}</span><Icon name="plus" /></summary>
        <div className="methods">{children}</div>
      </details>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="section-title">Selected projects</h2>
      <Project project={wasteScope} illustration={<TrackExample />} figure={<CountFigure />} result={
        <>YOLO26n reached <strong>72.66% COCO box AP</strong> at IoU 0.50–0.95 on <span className="whitespace-nowrap">5,036 held-out images.</span></>
      }>
        <WasteDetails />
      </Project>
      <Project project={pageToFrame} figure={<VerificationFigure />} benchmark={<VideoBenchmark />} result={
        <>The system correctly abstained in <strong>all {study.missing} cases</strong> with missing evidence.</>
      }>
        <VerificationDetails />
      </Project>
      <section className="earlier">
        <h3>Earlier work</h3>
        <ul>
          {earlierWork.map(work => (
            <li key={work.name}>
              <h4>{work.name}</h4>
              <p>{work.description}</p>
              <div className="links">
                <ExternalLink href={work.code} context={work.name}>Code</ExternalLink>
                <ExternalLink href={work.demo} context={work.name}>Demo</ExternalLink>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
