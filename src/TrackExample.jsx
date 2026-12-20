// Fixed viewpoint. Only the van's position and the visible track change.
function Street() {
  return (
    <>
      <path fill="#e3e1d7" d="M0 0h200v94H0z" />
      <path fill="#cecfc6" d="M0 0h48v78H0zM151 0h49v78h-49z" />
      <path fill="#b1c4c4" d="M12 0h25v43H12zM58 0h28v30H58zM112 0h28v30h-28zM164 0h25v43h-25z" />
      <path stroke="#f3f0e7" strokeWidth="4" d="M24 0v43M72 0v30M126 0v30M177 0v43M8 43h33M54 30h36m18 0h36m16 13h33" />
      <path fill="#adc1a9" d="M0 37Q19 23 23 43Q43 29 49 55Q73 44 79 70H0zM137 69q-1-25 19-20 5-27 27-14 7-17 17-14v49z" />
      <path fill="#829f89" d="M0 45q20-7 20 10 17-12 30 8l10 6H0zM143 71q8-18 23-14 8-18 22-8l12-7v29z" />
      <path fill="#c1c0b7" d="M0 66h200v22H0z" />
      <path stroke="#f5f3ea" strokeWidth="4" d="M0 66h200" />
      <path fill="#e6e3d9" d="M0 87h200v22H0z" />
      <path stroke="#bfc2b9" d="M42 87l-20 20m55-20-8 20m54-20 8 20m27-20 20 20" />
      <path fill="#a8b1af" d="M0 104h200v38H0z" />
      <path fill="#848f90" d="M0 110h200v32H0z" />
      <path stroke="#f4f2e5" strokeWidth="3" strokeDasharray="44 30" d="M-12 135h224" />
    </>
  )
}

function Bin() {
  return (
    <>
      <ellipse cx="105" cy="98" rx="34" ry="4" fill="#253937" opacity=".2" />
      <path fill="#126657" d="M77 48h46l-4 46-11 4-27-3z" />
      <path fill="#248879" d="M77 48l33 3-2 47-27-3z" />
      <path fill="#0b514b" d="M74 44l15-5 36 3v8l-15 6-36-4z" />
      <path fill="#469f8b" d="M74 44l15-6 36 3-15 7z" />
      <path fill="none" stroke="#123f39" strokeWidth="3" strokeLinejoin="round" d="M112 44v-7l10-3v9" />
      <path stroke="#56ab97" strokeWidth="2" d="M84 58l2 31m17-29-1 31M76 47l32 3" />
      <path fill="#d7e7dd" d="M89 61l10 1v7l-10-1z" />
      <circle cx="84" cy="95" r="4" fill="#172c31" />
      <circle cx="115" cy="95" r="6" fill="#172c31" />
      <circle cx="115" cy="95" r="2.5" fill="#9aacb0" />
      <path stroke="#00473f" fill="none" strokeWidth="2.5"
        d="M68 39V28h11m42 0h11v11M68 94v11h11m42 0h11V94" />
      <rect x="75" y="5" width="50" height="21" rx="4" fill="#004d47" />
      <text x="100" y="20.5" fontSize="16" fontWeight="650" textAnchor="middle" fill="white">ID 7</text>
    </>
  )
}

function Van({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <ellipse cx="90" cy="121" rx="90" ry="6" fill="#24323d" opacity=".35" />
      <path fill="#526c86" d="M4 110V35q0-8 8-8h102q9 0 14 7l24 32 19 7q6 2 6 10v27z" />
      <path fill="#68849d" d="M9 93V36q0-4 5-4h88v61z" />
      <path fill="#273f54" d="M109 36h12l24 31h-36z" />
      <path fill="#adc6cd" d="M113 40h6l18 23h-24z" />
      <path fill="#385068" d="M4 98h175v14H4z" />
      <path stroke="#415c74" strokeWidth="2" fill="none" d="M105 33v62h39V72m-34 3h12M15 86h80" />
      <path fill="#f9edc9" d="M162 79h15v8h-11z" />
      <path fill="#974e44" d="M4 66h6v19H4z" />
      <rect x="140" y="57" width="12" height="9" rx="3" fill="#283e50" />
      {[35, 142].map(cx => (
        <g key={cx}>
          <circle cx={cx} cy="108" r="16" fill="#243543" />
          <circle cx={cx} cy="108" r="9" fill="#b4c3cc" />
          <circle cx={cx} cy="108" r="4" fill="#566a7c" />
        </g>
      ))}
    </g>
  )
}

const steps = [
  { label: 'Visible', x: -126, visible: true },
  { label: 'Hidden by van', x: 10, visible: false },
  { label: 'Reconnected', x: 144, visible: true },
]

export default function TrackExample() {
  return (
    <figure className="track-example">
      <ol>
        {steps.map(({ label, x, visible }) => (
          <li key={label}>
            <svg width="200" height="142" viewBox="0 0 200 142" aria-hidden="true">
              <Street />
              {visible && <Bin />}
              <Van x={x} />
            </svg>
            {label}
          </li>
        ))}
      </ol>
      <figcaption>
        <strong>Illustration of track reconnection</strong>
        When the van passes, I reconnect the bin to its earlier track (ID 7) to avoid counting it twice.
      </figcaption>
    </figure>
  )
}
