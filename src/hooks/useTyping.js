import { useEffect, useState } from 'react'

export function useTyping(words, { enabled = true } = {}) {
  const [text, setText] = useState(enabled ? '' : words[0])
  const [i, setI] = useState(0)
  const [del, setDel] = useState(false)

  useEffect(() => {
    if (!enabled) { setText(words[0]); return }
    const w = words[i]
    let delay = del ? 28 : 65
    if (!del && text === w) delay = 1500
    const t = setTimeout(() => {
      if (!del && text === w) return setDel(true)
      if (del && text === '') { setDel(false); return setI((i + 1) % words.length) }
      setText(del ? w.slice(0, text.length - 1) : w.slice(0, text.length + 1))
    }, delay)
    return () => clearTimeout(t)
  }, [text, del, i, words, enabled])

  return text
}
