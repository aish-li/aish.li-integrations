#!/usr/bin/env bash
set -euo pipefail

if [ -z "${AISH_API_KEY:-}" ]; then
  echo "Error: AISH_API_KEY is not set. Generate an API key at https://aish.li/en/keys/api" >&2
  exit 1
fi

if ! command -v jq >/dev/null 2>&1; then
  echo "Error: jq is required to parse JSON responses." >&2
  exit 1
fi

BASE_URL="${AISH_API_BASE_URL:-https://api.aish.li}"
AGENT="${AISH_FORM_AGENT:-demo/transport}"
ENCODED_AGENT="${AGENT//\//%2F}"

echo "Starting conversational form session for agent: ${AGENT}"
INIT_RESPONSE=$(curl --fail --silent --show-error -X POST \
  "${BASE_URL}/v1/form?agent=${ENCODED_AGENT}" \
  -H "X-API-Key: ${AISH_API_KEY}")

SESSION_ID=$(printf '%s' "${INIT_RESPONSE}" | jq -r '.sessionID')
NEXT_QUESTION=$(printf '%s' "${INIT_RESPONSE}" | jq -r '.mapForm.nextQuestion // empty')

echo "Session ID: ${SESSION_ID}"
echo "Agent prompt: ${NEXT_QUESTION}"
echo "Submitting user reply..."

TURN_RESPONSE=$(curl --fail --silent --show-error -X POST \
  "${BASE_URL}/v1/form/${SESSION_ID}?agent=${ENCODED_AGENT}" \
  -H "X-API-Key: ${AISH_API_KEY}" \
  -d 'John Doe, traveling from Paris to Rome tomorrow at 10:00')

printf '%s\n' "${TURN_RESPONSE}" | jq .
