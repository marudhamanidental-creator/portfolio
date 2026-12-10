import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { HeadContext, type HeadData } from "./components/ui/Seo";
export { content } from "./data";
export { renderHeadTags } from "./components/ui/Seo";

/** Renders one route to static HTML, waiting for every lazy chunk, and returns its head tags. */
export async function render(url: string): Promise<{ html: string; head: HeadData | null }> {
  const collector: { current: HeadData | null } = { current: null };
  const { prelude } = await prerenderToNodeStream(
    <HeadContext.Provider value={collector}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HeadContext.Provider>,
  );
  const chunks: Buffer[] = [];
  for await (const c of prelude) chunks.push(Buffer.from(c));
  return { html: Buffer.concat(chunks).toString("utf8"), head: collector.current };
}
