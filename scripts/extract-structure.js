const { fetchNode, parseArgs } = require('./figma-api')

async function main() {
  const { url, token } = parseArgs(process.argv)
  const doc = await fetchNode(url, token)

  const structure = {
    name: doc.name,
    type: doc.type,
    children: buildTree(doc, 0),
  }

  console.log(JSON.stringify(structure, null, 2))
}

function buildTree(node, depth) {
  if (depth > 5) return undefined
  if (!node.children) return undefined

  return node.children.map((child) => {
    const entry = {
      name: child.name,
      type: child.type,
    }

    // TEXT 노드는 내용 요약 포함
    if (child.type === 'TEXT') {
      entry.characters = child.characters?.slice(0, 80)
    }

    // 자식이 있으면 재귀
    if (child.children && child.children.length > 0) {
      entry.childCount = child.children.length
      const subtree = buildTree(child, depth + 1)
      if (subtree) entry.children = subtree
    }

    return entry
  })
}

main().catch((err) => {
  console.log(JSON.stringify({ error: err.message }))
  process.exit(1)
})
