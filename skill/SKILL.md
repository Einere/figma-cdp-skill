---
name: figma-cdp
description: Figma REST API를 통해 디자인 토큰과 화면 구조를 추출
---

# Figma 디자인 추출 스킬

Figma REST API를 통해 디자인 정보를 추출한다.

## 전제 조건

Figma Personal Access Token이 필요하다.
환경변수 `FIGMA_PERSONAL_ACCESS_TOKEN`을 설정하거나, 스크립트 두 번째 인자로 전달한다.

## 트리거

- Figma URL(`figma.com/design/...`) 포함 메시지
- "디자인 토큰", "화면 구조", "디자인 확인" 등 키워드

## 실행 절차

### 1. 작업 유형 판단

사용자 메시지에서 의도를 파악:

| 키워드 | 작업 | 스크립트 |
|--------|------|----------|
| 토큰, 색상, 타이포, 스페이싱, 디자인 시스템 | 디자인 토큰 추출 | extract-tokens.js |
| 구조, 레이어, 프레임, 컴포넌트, 화면 파악 | 화면 구조 파악 | extract-structure.js |

명시적이지 않으면 사용자에게 질문.

### 2. 스크립트 실행

```bash
# 디자인 토큰 추출
node ~/.claude/scripts/figma/extract-tokens.js "<figma-url>" [token]

# 화면 구조 파악
node ~/.claude/scripts/figma/extract-structure.js "<figma-url>" [token]
```

### 3. 결과 출력

JSON 결과를 사람이 읽기 좋은 형태로 정리하여 대화에 출력.
에러 JSON이 반환되면 원인을 설명하고 해결 방법을 안내.
