#!/bin/sh
set -e

GOOGLE_CODE="${NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE}"
PLACEHOLDER="_GOOGLE_VERIFICATION_KEYWORD_"

if [ -z "${GOOGLE_CODE}" ]; then
  echo "NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE not provided. Google verification meta will be omitted."
  find /app/apps/sysbehave/.next -type f -name "*.js" -exec sed -i "s|${PLACEHOLDER}||g" {} +
else
  echo "Injecting Google verification code into build output..."
  find /app/apps/sysbehave/.next -type f -name "*.js" -exec sed -i "s|${PLACEHOLDER}|${GOOGLE_CODE}|g" {} +
fi

echo "Replacement complete. Starting application..."

exec "$@"

