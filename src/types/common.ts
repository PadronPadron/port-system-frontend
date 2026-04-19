export type DictionaryValue =
  | string
  | number
  | boolean
  | null
  | Dictionary
  | DictionaryValue[];

export type Dictionary = {
  [key: string]: DictionaryValue;
};
