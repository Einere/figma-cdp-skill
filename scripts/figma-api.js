const https = require('https')

/**
 * Figma URL을 파싱하여 fileKey와 nodeId를 추출
 * @param {string} url - Figma URL
 * @returns {{ fileKey: string, nodeId: string | null }}
 */
function parseFigmaUrl(url) {
  // https://www.figma.com/design/<fileKey>/<name>?node-id=<nodeId>&...
  const fileMatch = url.match(/figma\.com\/(?:design|file)\/([a-zA-Z0-9]+)/)
  if (!fileMatch) {
    throw new Error('유효하지 않은 Figma URL입니다.')
  }

  const fileKey = fileMatch[1]
  const nodeIdMatch = url.match(/node-id=([^&]+)/)
  const rawNodeId = nodeIdMatch ? decodeURIComponent(nodeIdMatch[1]) : null
  const nodeId = rawNodeId ? rawNodeId.replace(/-/g, ':') : null

  return { fileKey, nodeId }
}

/**
 * Figma REST API 호출
 * @param {string} endpoint - API 경로 (e.g., /v1/files/:key)
 * @param {string} token - Figma Personal Access Token
 * @returns {Promise<object>}
 */
function fetchFigmaApi(endpoint, token) {
  return new Promise((resolve, reject) => {
    const url = `https://api.figma.com${endpoint}`
    https
      .get(url, { headers: { 'X-Figma-Token': token } }, (res) => {
        let data = ''
        res.on('data', (chunk) => (data += chunk))
        res.on('end', () => {
          const json = JSON.parse(data)
          if (json.status === 403) {
            reject(new Error('Figma API 인증 실패: 토큰을 확인해주세요.'))
          } else if (json.status === 404) {
            reject(new Error('파일 또는 노드를 찾을 수 없습니다.'))
          } else if (json.err) {
            reject(new Error(`Figma API 오류: ${json.err}`))
          } else {
            resolve(json)
          }
        })
      })
      .on('error', (err) => reject(new Error(`네트워크 오류: ${err.message}`)))
  })
}

/**
 * Figma 노드 데이터를 가져옴
 * @param {string} url - Figma URL
 * @param {string} token - Figma Personal Access Token
 * @returns {Promise<object>} 노드 document 객체
 */
async function fetchNode(url, token) {
  const { fileKey, nodeId } = parseFigmaUrl(url)

  if (nodeId) {
    const endpoint = `/v1/files/${fileKey}/nodes?ids=${encodeURIComponent(nodeId)}`
    const data = await fetchFigmaApi(endpoint, token)
    const node = data.nodes[nodeId]
    if (!node || !node.document) {
      throw new Error(`노드 ${nodeId}를 찾을 수 없습니다.`)
    }
    return node.document
  }

  const endpoint = `/v1/files/${fileKey}`
  const data = await fetchFigmaApi(endpoint, token)
  return data.document
}

/**
 * 토큰을 환경변수 또는 CLI 인자에서 가져옴
 * @param {string[]} args - process.argv
 * @returns {{ url: string, token: string }}
 */
function parseArgs(args) {
  const url = args[2]
  const token = args[3] || process.env.FIGMA_PERSONAL_ACCESS_TOKEN

  if (!url) {
    throw new Error('사용법: node <script> <figma-url> [token]')
  }
  if (!token) {
    throw new Error(
      'Figma 토큰이 필요합니다. 환경변수 FIGMA_PERSONAL_ACCESS_TOKEN을 설정하거나 두 번째 인자로 전달해주세요.'
    )
  }

  return { url, token }
}

module.exports = { parseFigmaUrl, fetchFigmaApi, fetchNode, parseArgs }
