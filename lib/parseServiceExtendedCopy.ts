/** Rich segments for the below-fold service copy (after --- in description). */

export type ExtendedSegment =
  | { kind: 'h3'; title: string; subtitle?: string }
  | { kind: 'p'; text: string }
  | { kind: 'checks'; items: string[] }
  | { kind: 'steps'; items: string[] }
  | { kind: 'callout'; text: string }

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 56)
}

/** Unique id for TOC anchors (handles duplicate titles). */
export function nextHeadingSlug(title: string, used: Map<string, number>): string {
  const base = slugify(title) || 'section'
  const n = used.get(base) ?? 0
  used.set(base, n + 1)
  return n === 0 ? base : `${base}-${n}`
}

/**
 * Heuristics tuned for marketing copy: short lone lines → headings, ✔ blocks → lists,
 * short consecutive lines without sentence punctuation → step lists, 👉 → callout.
 */
export function parseExtendedDescription(raw: string): ExtendedSegment[] {
  const blocks = raw
    .trim()
    .split(/\n\n+/)
    .map((b) => b.trim())
    .filter(Boolean)
  const out: ExtendedSegment[] = []

  for (const block of blocks) {
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)

    if (lines.length === 0) continue

    if (lines.every((l) => /^✔\s?/.test(l))) {
      out.push({ kind: 'checks', items: lines.map((l) => l.replace(/^✔\s*/, '')) })
      continue
    }

    if (block.startsWith('👉')) {
      out.push({ kind: 'callout', text: block.replace(/^👉\s*/, '').trim() })
      continue
    }

    // Short stacked lines (process / next steps): no em-dash, no questions, mostly unambiguous phrase-per-line
    if (
      lines.length >= 3 &&
      lines.every((l) => l.length >= 6 && l.length <= 90) &&
      lines.every((l) => !l.includes('—') && !l.includes('?')) &&
      lines.filter((l) => /[.!?]/.test(l)).length <= 1
    ) {
      out.push({ kind: 'steps', items: lines })
      continue
    }

    if (lines.length === 2) {
      const [a, b] = lines
      const aShort = a.length <= 98
      const bShort = b.length <= 140
      const aTitle = /^[A-Z]/.test(a) && (a.endsWith('?') || !/\.\s/.test(a))
      if (aShort && bShort && aTitle) {
        const bLooksSubtitle =
          b.length < 95 && !/[.!?]/.test(b.slice(-1)) && b.split(/\s+/).length <= 12
        if (bLooksSubtitle) {
          out.push({ kind: 'h3', title: a, subtitle: b })
          continue
        }
        out.push({ kind: 'h3', title: a })
        out.push({ kind: 'p', text: b })
        continue
      }
    }

    if (lines.length === 1) {
      const line = lines[0]
      const wordCount = line.split(/\s+/).length
      const isHeading =
        line.length <= 102 &&
        wordCount <= 16 &&
        /^[A-Z]/.test(line) &&
        (line.endsWith('?') || !/\.\s/.test(line))
      if (isHeading) {
        out.push({ kind: 'h3', title: line })
        continue
      }
    }

    out.push({ kind: 'p', text: block })
  }

  return out
}
