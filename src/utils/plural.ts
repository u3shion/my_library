const russianPluralRules = new Intl.PluralRules('ru-RU')

const bookForms: Record<Intl.LDMLPluralRule, string> = {
  zero: 'книг',
  one: 'книга',
  two: 'книги',
  few: 'книги',
  many: 'книг',
  other: 'книг',
}

export function formatBookCount(count: number): string {
  return `${count} ${bookForms[russianPluralRules.select(count)]}`
}
