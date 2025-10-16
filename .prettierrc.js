module.exports = {
  // Style de code
  semi: true, // Ex: const a = 5; - Évite les erreurs de parsing
  singleQuote: true, // Utilisation de guillemets simples
  jsxSingleQuote: true, // Guillemets simples en JSX

  // Indentation et formatage
  tabWidth: 2, // 2 espaces par niveau d'indentation
  useTabs: false, // Utilisation d'espaces au lieu de tabulations
  printWidth: 100, // Coupe les lignes à 100 caractères
  bracketSpacing: true, // Espacement des accolades : { foo: bar }
  bracketSameLine: false, // Place la > sur une nouvelle ligne en JSX

  // Style des fonctions et flèches
  arrowParens: "avoid", // a => {} au lieu de (a) => {}

  // Virgules et fin de ligne
  trailingComma: "all", // Ajoute des virgules de fin de ligne
  endOfLine: "auto", // Gestion automatique des fins de ligne (LF/CRLF)

  // Plugins
  plugins: [
    "prettier-plugin-tailwindcss", // Trie automatiquement les classes Tailwind CSS
  ],

  // Configuration spécifique à Tailwind
  tailwindConfig: "./tailwind.config.js",
  tailwindFunctions: ["cn", "clsx"], // Fonctions utilitaires pour les classes conditionnelles
};
