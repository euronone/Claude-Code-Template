import DOMPurify from "dompurify";

/** Allowed HTML tags for sanitized content rendering. */
const ALLOWED_TAGS = [
  "b",
  "i",
  "em",
  "strong",
  "a",
  "p",
  "br",
  "ul",
  "ol",
  "li",
  "code",
  "pre",
  "blockquote",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "span",
  "div",
] as const;

/** Allowed HTML attributes for sanitized content. */
const ALLOWED_ATTR = ["href", "target", "rel", "class", "id"] as const;

/**
 * Sanitizes HTML content to prevent XSS attacks.
 * Only allows a safe subset of tags and attributes.
 */
export function sanitizeHtml(dirty: string): string {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: [...ALLOWED_TAGS],
    ALLOWED_ATTR: [...ALLOWED_ATTR],
    ALLOW_DATA_ATTR: false,
  });
}

/**
 * Sanitizes markdown content by stripping dangerous HTML
 * while preserving standard markdown syntax.
 *
 * Removes script tags, event handlers, and javascript: URLs
 * but keeps markdown formatting intact.
 */
export function sanitizeMarkdown(markdown: string): string {
  let sanitized = markdown;

  // Remove script tags and their content
  sanitized = sanitized.replace(
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    ""
  );

  // Remove event handler attributes (onclick, onerror, etc.)
  sanitized = sanitized.replace(/\bon\w+\s*=\s*["'][^"']*["']/gi, "");

  // Remove javascript: URLs
  sanitized = sanitized.replace(/javascript\s*:/gi, "");

  // Remove data: URLs (potential XSS vector)
  sanitized = sanitized.replace(/data\s*:\s*text\/html/gi, "");

  return sanitized;
}
