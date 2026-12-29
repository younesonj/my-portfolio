/* Build step that writes the resume straight into the pages. */
import type { Plugin } from 'vite';
import { factsFr, pageFr } from '../src/content/fr';
import { esc } from '../src/core/html';
import { resumeHtml, resumeText, shellVars } from '../src/resume/render';

const frVars: Record<string, string> = {
  PAGE_TITLE: esc(pageFr.title),
  DESCRIPTION: esc(`${factsFr.meta.headline} ${factsFr.meta.focus}`),
  R_BANNER: esc(pageFr.banner),
  R_CTA: esc(pageFr.cta),
};

/** Bakes the resume into index.html and fr/index.html and emits /resume.txt and /resume.fr.txt, so the CV works without JavaScript (and with curl). */
export function resumePlugin(): Plugin {
  return {
    name: 'resume-prerender',
    transformIndexHtml(html, ctx) {
      const fr = ctx.path.startsWith('/fr/');
      const vars = fr ? frVars : shellVars();
      return html.replace('<!--RESUME-->', () => resumeHtml(fr ? factsFr : undefined)).replace(/\{\{([A-Z_]+)\}\}/g, (m, k: string) => vars[k] ?? m);
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'resume.txt', source: resumeText() });
      this.emitFile({ type: 'asset', fileName: 'resume.fr.txt', source: resumeText(factsFr) });
    },
    configureServer(server) {
      for (const [path, facts] of [['/resume.txt', undefined], ['/resume.fr.txt', factsFr]] as const)
        server.middlewares.use(path, (_req, res) => {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.end(resumeText(facts));
        });
    },
  };
}
