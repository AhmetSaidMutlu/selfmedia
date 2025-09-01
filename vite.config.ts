import { defineConfig } from "vite";
<title>PDF to AI Posts</title>
<meta name="description" content="Transform your PDFs into engaging social media posts with AI" />
<meta name="author" content="AhmetSaidMutlu" />

<meta property="og:title" content="pdf-to-ai-post" />
<meta property="og:description" content="AhmetSaidMutlu Generated Project" />
<meta property="og:type" content="website" />
<meta property="og:image" content="https://yourdomain.com/opengraph-image.png" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="@AhmetSaidMutlu" />
<meta name="twitter:image" content="https://yourdomain.com/opengraph-image.png" />

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    // mode === 'development' && componentTagger(),  <- Bu satırı sil
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
