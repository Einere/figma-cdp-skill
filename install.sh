#!/bin/bash
set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

SKILL_DIR="$HOME/.claude/skills/figma-cdp"
SCRIPTS_DIR="$HOME/.claude/scripts/figma"

echo "figma-cdp 스킬을 설치합니다..."

# 디렉토리 생성
mkdir -p "$SKILL_DIR"
mkdir -p "$SCRIPTS_DIR"

# 스킬 파일 복사
cp "$SCRIPT_DIR/skill/SKILL.md" "$SKILL_DIR/SKILL.md"

# 스크립트 파일 복사
cp "$SCRIPT_DIR/scripts/figma-api.js" "$SCRIPTS_DIR/figma-api.js"
cp "$SCRIPT_DIR/scripts/extract-tokens.js" "$SCRIPTS_DIR/extract-tokens.js"
cp "$SCRIPT_DIR/scripts/extract-structure.js" "$SCRIPTS_DIR/extract-structure.js"

echo ""
echo "설치 완료!"
echo ""
echo "설치된 파일:"
echo "  $SKILL_DIR/SKILL.md"
echo "  $SCRIPTS_DIR/figma-api.js"
echo "  $SCRIPTS_DIR/extract-tokens.js"
echo "  $SCRIPTS_DIR/extract-structure.js"
echo ""
echo "사용하려면 환경변수를 설정하세요:"
echo "  export FIGMA_PERSONAL_ACCESS_TOKEN=\"your-token-here\""
