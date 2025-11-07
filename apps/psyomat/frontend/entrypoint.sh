#!/bin/sh
set -e

# Get the actual API host from environment variables
API_HOST="${NEXT_PUBLIC_API_HOST}"

if [ -z "${API_HOST}" ]; then
  echo "Error: NEXT_PUBLIC_API_HOST is not set. Aborting startup." >&2
  exit 1
fi

echo "Replacing _API_URL_KEYWORD_ with ${API_HOST} in build output..."

# Find and replace the keyword in all .js files in the .next directory
find /app/apps/psyomat/frontend/.next -type f -name "*.js" -exec sed -i "s|_API_URL_KEYWORD_|${API_HOST}|g" {} +

echo "Replacement complete. Starting application..."

exec "$@"

