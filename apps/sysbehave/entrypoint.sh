#!/bin/sh
set -e

GOOGLE_CODE="${NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE}"

if [ -z "${GOOGLE_CODE}" ]; then
  echo "Error: NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE is not set. Aborting startup." >&2
  exit 1
fi

echo "Replacing _GOOGLE_VERIFICATION_KEYWORD_ with provided verification code in build output..."

find /app/apps/sysbehave/.next -type f -name "*.js" -exec sed -i "s|_GOOGLE_VERIFICATION_KEYWORD_|${GOOGLE_CODE}|g" {} +

echo "Replacement complete. Starting application..."

exec "$@"

