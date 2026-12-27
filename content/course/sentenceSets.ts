export default [
  {
    id: 'introduction-sentences',
    sentenceCount: 5,
    sentences: [
      { meaning: { es: 'Yo soy estudiante.' }, kanji: '私|は|学生|です', kana: 'わたしはがくせいです' },
      { meaning: { es: 'Tú eres profesor.' }, kanji: 'あなた|は|先生|です', kana: 'あなたはせんせいです' },
      { meaning: { es: 'Él es médico.' }, kanji: '彼|は|医者|です', kana: 'かれはいしゃです' },
      { meaning: { es: 'Ella es estudiante.' }, kanji: '彼女|は|学生|です', kana: 'かのじょはがくせいです' },
      { meaning: { es: 'Esto es una manzana.' }, kanji: 'これ|は|りんご|です', kana: 'これはりんごです' },
      { meaning: { es: 'Esto es un escritorio.' }, kanji: 'これ|は|机|です', kana: 'これはつくえです' },
    ],
    fillers: ['が', 'を', 'に', 'の', 'ます', '椅子'],
  },
] satisfies SentenceSet[]
