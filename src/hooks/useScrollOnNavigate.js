import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/** Opens a new page at its top, or at the section its address names, such as /#faq. */
export function useScrollOnNavigate() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1))
    if (section) section.scrollIntoView({ behavior: 'instant' })
    // Back and Forward keep the place the browser remembers.
    else if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
    // Links inside one page are left to the browser, so only a new page counts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])
}
