export function formatDate(dateString) {
  const date = new Date(dateString.replace(' ', 'T'))
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}