import { useEffect } from 'react'

const HOME_TITLE = 'BrokerLoop | Property listings for brokers in Pune'

/** Sets the browser tab title. Without a title, it is the home page's. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | BrokerLoop` : HOME_TITLE
  }, [title])
}
