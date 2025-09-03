export {};

declare global {
  namespace globalThis {
    var __GOOGLE_TRANSLATION_CONFIG__: {
      languages: {
        name: string;
        title: string;
        flag: string;
      }[];
      defaultLanguage: string;
    };
  }
}
