import { BIRTH_DATE, NAME } from '../config'

const BIRTH_YEAR = BIRTH_DATE.slice(0, 4)

type OverlayProps = {
  months: number
}

export function Overlay({ months }: OverlayProps) {
  const years = Math.floor(months / 12)

  return (
    <>
      <div className="vignette" />

      <header className="overlay overlay-top">
        <p className="kicker">A Life in Marbles</p>
        <h1 className="name">{NAME}</h1>
        <div className="rules">
          <span>One Marble · One Month</span>
        </div>
      </header>

      <div className="rail rail-left">Drag to Rotate</div>
      <div className="rail rail-right">Est. {BIRTH_YEAR}</div>

      <footer className="overlay overlay-bottom">
        <p className="count">{months.toLocaleString()}</p>
        <p className="count-label">
          Months · {years} Years Lived
        </p>
      </footer>
    </>
  )
}
