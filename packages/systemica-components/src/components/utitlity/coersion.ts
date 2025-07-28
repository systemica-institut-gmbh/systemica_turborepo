export const coerceStringArray = (value: string | string[]) => {

  if (typeof value === 'string') {
    return value.split(',').map(str => str.trim());
  }

  return value.map((str) => str.trim());
}

export const coerceBooleanProperty = (value?: string) => {
  return Boolean(value);
}
