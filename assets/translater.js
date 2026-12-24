const transliterationEnglishToRussianMap = {
  'a': 'а', 'b': 'б', 'C': 'ц', 'd': 'д', 'e': 'е', 'f': 'ф',
  'g': 'г', 'h': 'х', 'i': 'и', 'j': 'ж', 'k': 'к', 'l': 'л',
  'm': 'м', 'n': 'н', 'o': 'о', 'p': 'п', 'q': 'ю', 'r': 'р',
  's': 'с', 't': 'т', 'u': 'у', 'v': 'в', 'w': 'В', 'x': 'Х',
  'y': 'й', 'z': 'з', 'U': 'ё', 'H': 'щ', 'T': 'ъ', 'S': 'ш',
  'M': 'ь', 'I': 'ы', 'E': 'э', 'c': 'ч', 'Y': 'я'
};

const transliterationRussianToEnglishMap = {
  'а': 'a', 'б': 'b', 'ц': 'C', 'д': 'd', 'е': 'e', 'ф': 'f',
  'г': 'g', 'х': 'h', 'и': 'i', 'ж': 'j', 'к': 'k', 'л': 'l',
  'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'ю': 'q', 'р': 'r',
  'с': 's', 'т': 't', 'у': 'u', 'в': 'v',
  'й': 'y', 'з': 'z', 'ё': 'U', 'щ': 'H', 'ъ': 'T', 'ш': 'S',
  'ь': 'M', 'ы': 'I', 'э': 'E', 'ч': 'c', 'я': 'Y'
};

function engToRus(engWord) {
  return engWord.split('')
    .map(letter => transliterationEnglishToRussianMap[letter] || letter).join('');
}

function rusToEng(rusWord) {
  return rusWord.toLowerCase().split('')
    .map(letter => transliterationRussianToEnglishMap[letter] || letter).join('');
}