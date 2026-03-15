# figma-cdp

Figma REST API를 통해 디자인 토큰과 화면 구조를 추출하는 [Claude Code](https://claude.ai/code) 스킬입니다.

## 기능

- **디자인 토큰 추출** — 색상(fills), 타이포그래피(font, size, weight), 스페이싱(auto layout padding/gap)
- **화면 구조 파악** — 프레임/컴포넌트 계층 구조를 트리 형태로 출력 (최대 depth 5)

## 전제 조건

- [Node.js](https://nodejs.org/) (v18+)
- Figma Personal Access Token ([발급 방법](https://help.figma.com/hc/en-us/articles/8085703771159-Manage-personal-access-tokens))

## 설치

```bash
git clone https://github.com/user/figma-cdp-skill.git
cd figma-cdp-skill
bash install.sh
```

설치 스크립트가 다음 위치에 파일을 복사합니다:

| 파일 | 경로 |
|------|------|
| 스킬 정의 | `~/.claude/skills/figma-cdp/SKILL.md` |
| 공통 API 모듈 | `~/.claude/scripts/figma/figma-api.js` |
| 토큰 추출 | `~/.claude/scripts/figma/extract-tokens.js` |
| 구조 추출 | `~/.claude/scripts/figma/extract-structure.js` |

## 설정

Figma Personal Access Token을 환경변수로 설정합니다:

```bash
export FIGMA_PERSONAL_ACCESS_TOKEN="figd_xxxxx"
```

셸 프로필(`~/.zshrc`, `~/.bashrc` 등)에 추가하면 영구 적용됩니다.

## 사용법

### Claude Code에서

Figma URL을 포함한 메시지를 보내면 스킬이 자동 트리거됩니다:

```
이 디자인의 토큰을 추출해줘
https://www.figma.com/design/abc123/MyProject?node-id=1-2
```

```
이 화면 구조를 파악해줘
https://www.figma.com/design/abc123/MyProject?node-id=3-4
```

### 직접 실행

```bash
# 디자인 토큰 추출
node ~/.claude/scripts/figma/extract-tokens.js "<figma-url>" [token]

# 화면 구조 파악
node ~/.claude/scripts/figma/extract-structure.js "<figma-url>" [token]
```

## 출력 예시

### 디자인 토큰

```json
{
  "colors": [
    { "value": "#1A1A1A", "opacity": 1 },
    { "value": "#FFFFFF", "opacity": 1 }
  ],
  "typography": [
    {
      "name": "Heading",
      "fontFamily": "Pretendard",
      "fontWeight": 700,
      "fontSize": 24,
      "lineHeight": 32,
      "letterSpacing": -0.02
    }
  ],
  "spacing": [
    { "node": "Card", "gap": 12, "paddingTop": 16, "paddingLeft": 16 }
  ]
}
```

### 화면 구조

```json
{
  "name": "Card",
  "type": "COMPONENT",
  "children": [
    { "name": "Thumbnail", "type": "RECTANGLE" },
    { "name": "Title", "type": "TEXT", "characters": "제목 텍스트" },
    { "name": "Description", "type": "TEXT", "characters": "설명 텍스트" }
  ]
}
```

## 라이선스

MIT
