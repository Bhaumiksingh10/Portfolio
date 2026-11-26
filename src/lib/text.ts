/** Split "I build *backends*, and more" into plain and highlighted parts (text between asterisks is highlighted). */
export function markSegments(text: string): { text: string; mark: boolean }[] {
  return text
    .split('*')
    .map((part, index) => ({ text: part, mark: index % 2 === 1 }))
    .filter((segment) => segment.text.length > 0);
}

