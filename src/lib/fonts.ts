import { JetBrains_Mono } from 'next/font/google'

/**
 * Sistema tipográfico "Nautic — Dark macOS Pro" (v4)
 *
 * - Interfaz y display: SF Pro del sistema (`-apple-system` / `BlinkMacSystemFont`),
 *   definido como stack en `globals.css`. Es la voz nativa de macOS, sin descargar
 *   fuentes y sin fingir una tipografía propietaria: en otros sistemas cae a
 *   Segoe UI Variable y luego a la sans del sistema.
 * - JetBrains Mono: metadata técnica —versiones, tamaños, parámetros DSP, atajos.
 *   Es lo único que se descarga.
 */
export const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})
