const { fetchNode, parseArgs } = require('./figma-api')

async function main() {
  const { url, token } = parseArgs(process.argv)
  const doc = await fetchNode(url, token)

  const tokens = { colors: [], typography: [], spacing: [] }
  const seen = { colors: new Set(), typography: new Set(), spacing: new Set() }

  function walk(node) {
    if (node.fills) {
      for (const fill of node.fills) {
        if (fill.type === 'SOLID' && fill.color) {
          const hex = rgbToHex(fill.color)
          if (!seen.colors.has(hex)) {
            seen.colors.add(hex)
            tokens.colors.push({ value: hex, opacity: fill.opacity ?? 1 })
          }
        }
      }
    }

    if (node.type === 'TEXT' && node.style) {
      const s = node.style
      tokens.typography.push({
        name: node.name,
        characters: node.characters?.slice(0, 80),
        fontFamily: s.fontFamily,
        fontWeight: s.fontWeight,
        fontSize: s.fontSize,
        lineHeight: s.lineHeightPx,
        letterSpacing: round(s.letterSpacing),
      })
    }

    if (node.layoutMode) {
      const values = {}
      if (node.itemSpacing) values.gap = node.itemSpacing
      if (node.paddingTop) values.paddingTop = node.paddingTop
      if (node.paddingRight) values.paddingRight = node.paddingRight
      if (node.paddingBottom) values.paddingBottom = node.paddingBottom
      if (node.paddingLeft) values.paddingLeft = node.paddingLeft

      const key = JSON.stringify(values)
      if (Object.keys(values).length > 0 && !seen.spacing.has(key)) {
        seen.spacing.add(key)
        tokens.spacing.push({ node: node.name, ...values })
      }
    }

    if (node.children) {
      for (const child of node.children) walk(child)
    }
  }

  walk(doc)
  console.log(JSON.stringify(tokens, null, 2))
}

function rgbToHex({ r, g, b }) {
  const toHex = (v) =>
    Math.round(v * 255)
      .toString(16)
      .padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase()
}

function round(n) {
  return n != null ? Math.round(n * 100) / 100 : null
}

main().catch((err) => {
  console.log(JSON.stringify({ error: err.message }))
  process.exit(1)
})
