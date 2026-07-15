/**
 * Converts markdown content to styled HTML for display in the artifact panel
 * Uses the project's theme colors and fonts
 */
import { marked } from 'marked'

// Custom renderer to open links in new tabs
const renderer = new marked.Renderer()
renderer.link = ({ href, title, text }) => {
  const titleAttr = title ? ` title="${title}"` : ''
  return `<a href="${href}"${titleAttr} target="_blank" rel="noopener noreferrer">${text}</a>`
}

// Configure marked for GFM (tables, strikethrough, etc.)
marked.setOptions({
  gfm: true,
  breaks: false,
  renderer,
})

// Theme colors from the project
const THEME = {
  background: '#fbfbf9',
  backgroundAlt: '#eeece3',
  backgroundWhite: '#ffffff',
  foreground: '#292a2d',
  foregroundSecondary: '#5a5a5a',
  foregroundMuted: '#787068',
  accentBlue: '#5c8b9e',
  accentOrange: '#f6ad55',
  border: '#eeece3',
  success: '#22c55e',
  fontHeading: "'Playfair Display', Georgia, serif",
  fontBody: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
}

/**
 * Convert markdown to styled HTML
 */
export function markdownToStyledHtml(markdown: string, title?: string): string {
  const html = marked.parse(markdown) as string
  return buildStyledDocument(html, title)
}

/**
 * Build the complete styled HTML document
 */
function buildStyledDocument(content: string, title?: string): string {
  return `<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title || 'Rapport'}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: ${THEME.fontBody};
      font-size: 14px;
      line-height: 1.7;
      color: ${THEME.foreground};
      background-color: ${THEME.backgroundWhite};
      padding: 32px;
      max-width: 100%;
    }

    h1 {
      font-family: ${THEME.fontHeading};
      font-size: 28px;
      font-weight: 500;
      color: ${THEME.foreground};
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 2px solid ${THEME.accentBlue};
    }

    h2 {
      font-family: ${THEME.fontHeading};
      font-size: 20px;
      font-weight: 500;
      color: ${THEME.foreground};
      margin-top: 32px;
      margin-bottom: 16px;
      padding-bottom: 8px;
      border-bottom: 1px solid ${THEME.border};
    }

    h3 {
      font-family: ${THEME.fontHeading};
      font-size: 16px;
      font-weight: 500;
      color: ${THEME.foregroundSecondary};
      margin-top: 24px;
      margin-bottom: 12px;
    }

    p {
      margin-bottom: 16px;
    }

    strong {
      font-weight: 600;
      color: ${THEME.foreground};
    }

    em {
      font-style: italic;
    }

    blockquote {
      background: linear-gradient(135deg, ${THEME.accentBlue}10, ${THEME.accentOrange}10);
      border-left: 4px solid ${THEME.accentBlue};
      border-radius: 0 8px 8px 0;
      padding: 16px 20px;
      margin: 20px 0;
    }

    blockquote p {
      margin-bottom: 8px;
    }

    blockquote p:last-child {
      margin-bottom: 0;
    }

    blockquote strong {
      color: ${THEME.accentBlue};
    }

    hr {
      border: none;
      height: 1px;
      background: ${THEME.border};
      margin: 32px 0;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 13px;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    }

    thead {
      background: ${THEME.backgroundAlt};
    }

    th {
      text-align: left;
      padding: 12px 16px;
      font-weight: 600;
      color: ${THEME.foreground};
      border-bottom: 2px solid ${THEME.border};
    }

    td {
      padding: 12px 16px;
      border-bottom: 1px solid ${THEME.border};
      color: ${THEME.foregroundSecondary};
    }

    tr:last-child td {
      border-bottom: none;
    }

    tr:nth-child(even) {
      background: ${THEME.background};
    }

    ul, ol {
      margin: 16px 0;
      padding-left: 24px;
    }

    ul {
      list-style-type: disc;
    }

    ol {
      list-style-type: decimal;
    }

    ul ul {
      list-style-type: circle;
    }

    li {
      margin: 8px 0;
      color: ${THEME.foregroundSecondary};
    }

    li strong {
      color: ${THEME.foreground};
    }

    code {
      background: ${THEME.backgroundAlt};
      padding: 2px 6px;
      border-radius: 4px;
      font-family: 'SF Mono', Monaco, 'Cascadia Code', monospace;
      font-size: 12px;
      color: ${THEME.accentBlue};
    }

    pre {
      background: ${THEME.backgroundAlt};
      padding: 16px;
      border-radius: 8px;
      overflow-x: auto;
      margin: 16px 0;
    }

    pre code {
      background: none;
      padding: 0;
      color: ${THEME.foreground};
    }

    a {
      color: ${THEME.accentBlue};
      text-decoration: underline;
    }

    a:hover {
      color: #024cbb;
    }

    /* Task list checkboxes */
    input[type="checkbox"] {
      margin-right: 8px;
      accent-color: ${THEME.accentBlue};
    }

    /* Status indicators */
    td:first-child {
      font-weight: 500;
      color: ${THEME.foreground};
    }

    /* Footer styling */
    .footer {
      margin-top: 48px;
      padding-top: 24px;
      border-top: 1px solid ${THEME.border};
      text-align: center;
      font-size: 12px;
      color: ${THEME.foregroundMuted};
      font-style: italic;
    }

    /* Print styles */
    @media print {
      body {
        padding: 20px;
        font-size: 12px;
      }

      h1 { font-size: 24px; }
      h2 { font-size: 18px; }
      h3 { font-size: 14px; }

      table { font-size: 11px; }

      blockquote {
        background: none;
        border-left-color: ${THEME.foregroundMuted};
      }
    }
  </style>
</head>
<body>
  ${content}
</body>
</html>`
}

/**
 * Get the raw markdown content for download
 */
export function getMarkdownForDownload(markdown: string): Blob {
  return new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
}
