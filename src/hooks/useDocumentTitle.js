import { useEffect } from 'react';

// Custom hook (personal research): sets the browser tab title per page.
export default function useDocumentTitle(title) {
  useEffect(() => { document.title = `${title} | Brent Yram Buce`; }, [title]);
}
