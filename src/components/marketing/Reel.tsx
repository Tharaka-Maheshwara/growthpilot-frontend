import { useEffect, useState } from 'react'
import { businesses as list } from '../../data/businesses'
import { photo } from './content'
export function Reel({ i, close }: { i: number; close: () => void }) {
  const [tick, time] = useState(0),
    [paused, pause] = useState(false)
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => time((t) => (t + 1) % 120), 100)
    return () => clearInterval(id)
  }, [paused])
  return (
    <dialog
      className="reelDialog" aria-label="Sample video"
      ref={(d) => {
        if (d && !d.open) d.showModal()
      }}
      onCancel={close}
    >
      <div className="art">
        <img src={photo(i)} alt="" style={{ transform: 'scale(' + (1 + tick / 430) + ')' }} />
        <div>
          <mark>Motion demo · {12 - Math.floor(tick / 10)}s</mark>
          <strong key={Math.floor(tick / 40)} className="reveal">
            {list[i][1 + Math.floor(tick / 40)]}
          </strong>
        </div>
      </div>
      <progress aria-label="Video progress" max={120} value={tick} />
      <div className="flex">
        <button onClick={() => pause(!paused)}>{paused ? 'Play' : 'Pause'}</button>
        <button onClick={close}>Close ×</button>
      </div>
    </dialog>
  )
}
