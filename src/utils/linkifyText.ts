import DOMPurify from "dompurify";

const URL_REGEX =
  /(?:https?:\/\/|\bwww\.)(?:[\p{L}\p{N}_-]+\.)+(?:[a-z][a-z\d-]*[a-z\d]|한국)(?::\d+)?(?:[/?#][^\s<>"]*)?/giu;

const TRAILING_PUNCTUATION = /[.,!?:;'~…。、]$/u;

const BRACKET_PAIRS: Record<string, string> = { ")": "(", "]": "[" };

function hasUnpairedClosingBracket(url: string): boolean {
  const close = url.slice(-1);
  const open = BRACKET_PAIRS[close];

  return open !== undefined && url.split(close).length > url.split(open).length;
}

function trimTrailingPunctuation(url: string): string {
  let trimmed = url;
  while (TRAILING_PUNCTUATION.test(trimmed) || hasUnpairedClosingBracket(trimmed)) {
    trimmed = trimmed.slice(0, -1);
  }
  return trimmed;
}

export function linkifyText(text: string): string {
  if (!text) return "";

  const linkedText = text.replace(URL_REGEX, (match) => {
    const url = trimTrailingPunctuation(match);
    const href = /^www\./i.test(url) ? `https://${url}` : url;
    return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="comment-link">${url}</a>${match.slice(url.length)}`;
  });

  return DOMPurify.sanitize(linkedText, {
    ALLOWED_TAGS: ["a"],
    ALLOWED_ATTR: ["href", "target", "rel", "class"],
  });
}
