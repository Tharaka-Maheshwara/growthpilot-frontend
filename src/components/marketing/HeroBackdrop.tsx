import { businesses as list } from '../../data/businesses'
import { photo } from './content'
export function HeroBackdrop({ paused }: { paused: boolean }) {
  const tracks = [
    [3, 0, 7, 2, 4],
    [6, 8, 2, 5, 9],
    [4, 7, 0, 3, 8],
    [2, 5, 9, 6, 1],
    [0, 3, 8, 4, 7],
    [9, 6, 1, 2, 5],
    [8, 4, 7, 0, 3],
  ]
  return (
    <div className="heroBackdrop" aria-hidden="true" data-paused={paused}>
      <div className="posterWall">
        {tracks.map((ids, row) => (
          <div className="posterTrack" key={row}>
            {/* Two identical runs make the halfway reset seamless. */}
            {[...ids, ...ids].map((id, index) => (
              <div
                className="wallAd"
                key={index}
                style={{
                  backgroundImage:
                    'linear-gradient(transparent 30%, #190512d9),url(' + photo(id) + ')',
                }}
              >
                <span>{list[id][1]}</span>
                <strong>{list[id][2]}</strong>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
