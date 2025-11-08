#!/bin/sh
set -e

API_HOST="${NEXT_PUBLIC_API_HOST}"

if [ -z "${API_HOST}" ]; then
  echo "Error: NEXT_PUBLIC_API_HOST is not set. Aborting startup." >&2
  exit 1
fi

echo "Replacing _API_URL_KEYWORD_ with ${API_HOST} in build output..."

find /app/apps/dia/frontend/.next -type f -name "*.js" -exec sed -i "s|_API_URL_KEYWORD_|${API_HOST}|g" {} +

echo "Replacement complete. Starting application..."

exec "$@"

