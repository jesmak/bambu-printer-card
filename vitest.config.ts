import { defineConfig } from "vitest/config";

export default defineConfig({
    // The build replaces this with the version from package.json; the tests don't care which.
    define: { __CARD_VERSION__: '"0.0.0-test"' },
    // The card is a custom element, so the tests need a DOM to render into. A TZ takes effect only in processes.
    test: { environment: "happy-dom", pool: "forks", env: { TZ: "Europe/Helsinki" } },
});
