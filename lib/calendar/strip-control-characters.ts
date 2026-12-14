const CONTROL_CHARACTERS = /(?!\t)[\p{Cc}\p{Zl}\p{Zp}]/gu;

export const stripControlCharacters = (text: string) =>
  text.replace(CONTROL_CHARACTERS, "");
