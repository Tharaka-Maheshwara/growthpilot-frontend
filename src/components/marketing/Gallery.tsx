import { useState, type ReactNode } from 'react'
import { businesses as list } from '../../data/businesses'
import { Artwork } from './Artwork'
export function Gallery({
  i,
  choices,
  show,
}: {
  i: number
  choices: ReactNode
  show: (index: number) => void
}) {
  const [filter, format] = useState(0)
  const brand = list[i][1]
  return (
    <section id="gallery" className="tint">
      <div className="wrap">
        <label>Sample gallery</label>
        <h2>Designs & short videos for every business.</h2>
        <div className="flex">
          {choices}
          <div className="buttons">
            {['All media', 'Designs', 'Reels'].map((x, n) => (
              <button key={x} className={filter === n ? 'dark' : 'plain'} onClick={() => format(n)}>
                {x}
              </button>
            ))}
          </div>
        </div>
        <div className="third gallery">
          {filter !== 2 && (
            <>
              <Artwork i={i} />
              <div className="story">
                <b>{brand}</b>
                <h2>{list[i][2]}</h2>
                {list[i][3]}
              </div>
            </>
          )}
          {filter !== 1 && (
            <button onClick={() => show(i)}>
              <Artwork i={i} reel />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
