import { useState } from 'react'
import { pageToFrame, rules } from './data'
import { ExternalLink, Icon } from './uiComponents'

export default function RuleExample() {
  const [rule, setRule] = useState(rules[0])

  return (
    <figure className="example">
      <figcaption>
        <div className="example-top">
          <span className="eyebrow flex items-center gap-2">
            <Icon name="frame" /> PageToFrame example
          </span>
          <ExternalLink href={pageToFrame.demo} context={pageToFrame.name}>
            {pageToFrame.demoLabel}
          </ExternalLink>
        </div>
        <h2>Same video, different rule</h2>
      </figcaption>
      <div className="scene">
        <img src="/parcel.webp" width="896" height="504" fetchPriority="high"
          alt="Still from a synthetic clip of an orange box with white tape and a shipping label on a roller conveyor." />
        <span>00:03 · Local example</span>
      </div>
      <fieldset>
        <legend className="sr-only">Choose the guide’s color requirement</legend>
        <div className="options">
          {rules.map(option => (
            <label key={option.label}>
              <input type="radio" name="rule" value={option.label} className="sr-only"
                checked={rule === option} onChange={() => setRule(option)} />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="outcome" aria-live="polite" aria-atomic="true">
        <p className="guide">
          <Icon name="document" size={17} />
          {rule.quote ? <>Guide p. 2 <q>{rule.quote}</q></> : 'The guide specifies no color.'}
        </p>
        <p className="verdict">
          <strong className={rule.icon}>
            <Icon name={rule.icon} size={18} /> {rule.result}
          </strong>
          <span>{rule.reason}</span>
        </p>
      </div>
    </figure>
  )
}
