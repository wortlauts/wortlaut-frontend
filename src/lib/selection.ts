export function selectedTextWithin(container: HTMLElement): string {
  const selection = document.getSelection();
  if (!selection || selection.rangeCount === 0) {
    return "";
  }

  const range = selection.getRangeAt(0);
  return Array.from(container.querySelectorAll("p"))
    .filter((paragraph) => range.intersectsNode(paragraph))
    .map((paragraph) => textOfRangeWithin(range, paragraph))
    .join(" ")
    .trim();
}

function textOfRangeWithin(range: Range, element: Element): string {
  const part = document.createRange();
  part.selectNodeContents(element);
  if (element.contains(range.startContainer)) {
    part.setStart(range.startContainer, range.startOffset);
  }
  if (element.contains(range.endContainer)) {
    part.setEnd(range.endContainer, range.endOffset);
  }
  return part.toString();
}
