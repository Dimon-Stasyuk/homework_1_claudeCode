// TVmaze sends `summary` as HTML. DOMParser builds an inert document: scripts
// do not run and nothing is inserted into the page, so only the text is kept.
export function htmlToText(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  // textContent joins text nodes with no separator, so "<p>A.</p><p>B.</p>"
  // would become "A.B.". A space after each paragraph, line break and list
  // item keeps the words apart; extra spaces are collapsed below.
  for (const element of doc.body.querySelectorAll('p, br, li')) {
    element.after(' ')
  }
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim()
}
