import {
  absoluteError, clips, countAtError, earlierWork, meanError, pageToFrame, study, wasteScope,
} from './data'
import { ExternalLink, Icon } from './uiComponents'

function CountFigure() {
  return (
    <figure className="evidence">
      <figcaption>
        Count error by clip
        <ExternalLink href={wasteScope.counts} context="WasteScope">Count data</ExternalLink>
      </figcaption>
      <p>Predicted − reference · {clips.length} held-out clips</p>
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
      <p><b>Detection.</b> On 5,036 held-out StreetView-Waste images, YOLO26n reached
        72.66% COCO box AP at IoU 0.50–0.95 and 92.21% macro F1.</p>
      <p><b>Tracking.</b> I summed the absolute count errors and divided by the number
        of clips ({absoluteError} ÷ {clips.length} ≈ {meanError.toFixed(4)}).
        A correct count can hide identity switches. HOTA was 66.27% and IDF1 was 78.31%.</p>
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
      <p>The public replay shows recorded predictions. Live uploads require access to a separate service.</p>
      <section className="benchmark">
        <h4>Separate benchmark · NExT-GQA</h4>
        <p>I trained a QLoRA adapter on 1,000 questions for this video question-answering
          benchmark only. With retrieval settings fixed, I tested 656 questions across
          120 held-out videos.</p>
        <p>Answer accuracy rose from 63.87% to 70.12%. Grounded QA rose from 27.59% to 31.10%.</p>
        <ExternalLink href={pageToFrame.benchmark} context={pageToFrame.name}>Video benchmark</ExternalLink>
      </section>
    </>
  )
}

function Project({ project, result, figure, children }) {
  return (
    <article className="project paired" id={project.id} aria-label={project.name}>
      <div className="story">
        <h3><span className="eyebrow">{project.number}</span>{project.name}</h3>
        <p className="subject">{project.subject}</p>
        <p>{project.description}</p>
        <p>{project.decision}</p>
        <p className="key-result">{result}</p>
        <div className="links">
          <ExternalLink href={project.code} context={project.name}>Code</ExternalLink>
          <ExternalLink href={project.demo} context={project.name}>{project.demoLabel}</ExternalLink>
          {project.reports && <ExternalLink href={project.reports} context={project.name}>Reports</ExternalLink>}
        </div>
      </div>
      {figure}
      <details>
        <summary>Method and limitations <span className="sr-only">for {project.name}</span><Icon name="plus" /></summary>
        {children}
      </details>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="section-title">Selected projects</h2>
      <Project project={wasteScope} figure={<CountFigure />} result={
        <>Mean absolute error was <strong>{meanError.toFixed(2)} containers per clip</strong>.</>
      }>
        <WasteDetails />
      </Project>
      <Project project={pageToFrame} figure={<VerificationFigure />} result={
        <>The system returned <strong>Insufficient evidence</strong> in all {study.missing} cases where evidence was missing.</>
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
