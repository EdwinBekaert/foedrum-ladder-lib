/** The greeting for a visitor called `name`, in French when `language` is 'fr' and in English otherwise. */
export const greet = (name, language = 'en') =>
  language === 'fr' ? `Bonjour, ${name}!` : `Hello, ${name}!`;

/** The greeting for several visitors at once, in English: `greetAll(['Ann', 'Bob', 'Cy'])` → `Hello, Ann, Bob and Cy!`. */
export const greetAll = (names) =>
  names.length === 1
    ? greet(names[0])
    : `Hello, ${names.slice(0, -1).join(', ')} and ${names.at(-2)}!`;

/** The goodbye for a visitor called `name`, in French when `language` is 'fr' and in English otherwise. */
export const farewell = (name, language = 'en') =>
  language === 'fr' ? `Au revoir, ${language}!` : `Goodbye, ${name}!`;
