function findEnding(text: string, endings: VerbEnding[]): VerbEnding | undefined {
  return endings.filter((row) => text.endsWith(row.ending)).sort((a, b) => b.ending.length - a.ending.length)[0]
}

function applyRule(text: string, endings: VerbEnding[], rule: VerbFormRule): string | null {
  if ('replaceEnding' in rule) {
    return text.endsWith(rule.replaceEnding) ? text.slice(0, text.length - rule.replaceEnding.length) + rule.with : null
  }
  const row = findEnding(text, endings)
  const base = row?.bases[rule.base]
  if (!row || base === null || base === undefined) return null
  return text.slice(0, text.length - row.ending.length) + base + (rule.suffix ?? '')
}

function ruleFor(form: VerbForm, type: VerbType): VerbFormRule | null {
  const own = form.byType?.[type]
  if (own !== undefined) return own
  return form.rule ?? null
}

export function hasKnownEnding(verb: Verb, bases: VerbBases): boolean {
  const typeBases = bases[verb.type]
  if (!findEnding(verb.kana, typeBases.kana)) return false
  return !verb.kanji || !!findEnding(verb.kanji, typeBases.kanji ?? typeBases.kana)
}

export function conjugate(verb: Verb, formId: string, rules: VerbRules): VerbAnswer | null {
  const form = rules.forms.find((item) => item.id === formId)
  if (!form) return null

  if (form.derived) {
    const derived = conjugate(verb, form.derived.of, rules)
    if (!derived) return null
    return conjugate({ ...verb, kana: derived.kana, kanji: derived.kanji, type: 'ichidan' }, form.derived.as, rules)
  }

  const rule = ruleFor(form, verb.type)
  if (!rule) return null
  const typeBases = rules.bases[verb.type]
  const kana = applyRule(verb.kana, typeBases.kana, rule)
  if (kana === null) return null
  if (!verb.kanji) return { kana }
  const kanji = applyRule(verb.kanji, typeBases.kanji ?? typeBases.kana, rule)
  return kanji === null ? null : { kana, kanji }
}
