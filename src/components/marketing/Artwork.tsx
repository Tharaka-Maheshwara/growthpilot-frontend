import { businesses as list } from '../../data/businesses'
import { photo } from './content'
export function Artwork({
  i,
  reel = false,
  offer,
  color,
}: {
  i: number
  reel?: boolean
  offer?: string
  color?: string
}) {
  const [, brand, tag, detail] = list[i]
  return (
    <div className={'art ' + (reel ? 'motionAd' : '')}>
      <img alt={brand} src={photo(i)} />
      <div>
        <mark style={{ backgroundColor: color }}>{offer || tag}</mark>
        <strong>{brand}</strong>
        <small>{detail}</small>
      </div>
      {reel && (
        <>
          <span>▶ &nbsp; 0:12</span>
          <i />
        </>
      )}
    </div>
  )
}
