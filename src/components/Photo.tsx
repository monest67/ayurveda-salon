import { useState } from 'react'
import { LeafIcon } from './icons'

interface PhotoProps {
  src: string
  alt: string
  width: number
  height: number
  className?: string
  eager?: boolean
}

/**
 * Изображение с честной заглушкой, если файл ещё не положен в public/images.
 * Пропорции сохраняются; никаких внешних картинок.
 */
export default function Photo({ src, alt, width, height, className, eager }: PhotoProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`photo-fallback${className ? ` ${className}` : ''}`}
        style={{ aspectRatio: `${width} / ${height}` }}
        role="img"
        aria-label={alt}
      >
        <LeafIcon size={26} />
        <span>Фотография появится после добавления файла</span>
        <code>{src}</code>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}