import eslint_js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";

const asterisk_JS_PATH = "assets/js/asterisk/**/*.js";

export default defineConfig([
    globalIgnores(["**/*.{js,mjs,cjs}", `!${asterisk_JS_PATH}`]),
    {
        files: [asterisk_JS_PATH],
        extends: [eslint_js.configs.recommended],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "script",
            globals: globals.browser,
        },
        rules: {
            curly: ["error", "all"],
            "no-var": "error",
            "prefer-const": "error",
        },
    },
]);
