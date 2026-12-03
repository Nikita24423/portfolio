import { defineConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";

export default defineConfig({
  plugins: [
    viteStaticCopy({
      targets: [
        {
          src: "Резюме.pdf",
          dest: ".",
        },
        {
          src: "logos",
          dest: ".",
        },
      ],
    }),
  ],
});

