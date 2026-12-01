import { readFileSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv, type Plugin } from "vite"

const siteToken = "__SITE_URL__"
const sitemapFiles = ["robots.txt", "sitemap.xml"]
const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=63072000",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
}

function siteFilesPlugin(siteUrl: string, gtmId: string, metaVerification: string): Plugin {
  const normalizedUrl = siteUrl.replace(/\/$/, "")
  const replaceTokens = (content: string) =>
    content
      .replaceAll(siteToken, normalizedUrl)
      .replaceAll("__GTM_ID__", gtmId)
      .replaceAll("__META_VERIFICATION__", metaVerification)
  const readPublicFile = (fileName: string) =>
    replaceTokens(readFileSync(resolve(process.cwd(), "public", fileName), "utf8"))

  return {
    name: "site-files",
    transformIndexHtml(html) {
      return replaceTokens(html)
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const pathname = request.url?.split("?")[0]
        if (!pathname || !sitemapFiles.includes(pathname.slice(1))) {
          next()
          return
        }

        try {
          const content = readPublicFile(pathname.slice(1))
          response.setHeader("Content-Type", pathname.endsWith(".xml") ? "application/xml; charset=utf-8" : "text/plain; charset=utf-8")
          response.end(content)
        } catch {
          next()
        }
      })
    },
    closeBundle() {
      const outputDirectory = resolve(process.cwd(), "dist")
      for (const fileName of ["index.html", ...sitemapFiles]) {
        const filePath = resolve(outputDirectory, fileName)
        try {
          const content = readFileSync(filePath, "utf8")
          writeFileSync(filePath, replaceTokens(content))
        } catch {
          // Vite may omit an optional public file; the app can still build without it.
        }
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "")
  const siteUrl = env.VITE_SITE_URL || "https://dominio-a-confirmar.example"
  const gtmId = env.VITE_GTM_ID?.trim() || "GTM-XXXXXXX"
  const metaVerification = env.VITE_META_DOMAIN_VERIFICATION?.trim() || "COLE_O_CODIGO_AQUI"

  return {
    plugins: [react(), siteFilesPlugin(siteUrl, gtmId, metaVerification)],
    resolve: {
      alias: {
        "@": resolve(process.cwd()),
      },
    },
    server: {
      host: "0.0.0.0",
      allowedHosts: ["sb-5kn904dbtqfb.vercel.run"],
      headers: securityHeaders,
    },
    preview: {
      host: "0.0.0.0",
      headers: securityHeaders,
    },
    appType: "spa",
  }
})
