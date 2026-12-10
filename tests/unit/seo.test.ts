import { describe, expect, it } from "vitest";
import { buildHead, renderHeadTags } from "../../src/components/ui/Seo";
import { personSchema } from "../../src/utils/schema";
import { content } from "../../src/data";

describe("renderHeadTags", () => {
  it("renders title, canonical, OG and robots", () => {
    const html = renderHeadTags(buildHead({ title: "About", description: "Desc", path: "/about" }));
    expect(html).toContain("<title data-seo>About |");
    expect(html).toMatch(/rel="canonical" href="https?:\/\/[^"]+\/about"/);
    expect(html).toContain('property="og:image"');
    expect(html).toContain("index, follow");
  });

  it("escapes attribute and text content", () => {
    const html = renderHeadTags(buildHead({ title: '<b>"x"</b>', description: '"><script>alert(1)</script>', path: "/" }));
    expect(html).not.toContain("<script>alert");
    expect(html).toContain("&quot;&gt;&lt;script&gt;");
  });

  it("escapes < inside JSON-LD so it cannot close the script tag", () => {
    const html = renderHeadTags(buildHead({ title: "T", description: "D", path: "/", jsonLd: [{ name: "</script><script>alert(1)</script>" }] }));
    expect(html).not.toContain("</script><script>");
    expect(html).toContain("\\u003c/script");
  });

  it("marks noindex pages", () => {
    expect(renderHeadTags(buildHead({ title: "T", description: "D", path: "/x", noindex: true }))).toContain("noindex, nofollow");
  });
});

describe("structured data", () => {
  it("describes the doctor without invented credentials", () => {
    const p = personSchema(content.profile, content.qualifications, content.expertise) as Record<string, unknown>;
    expect(p["@type"]).toBeTruthy();
    expect(JSON.stringify(p)).toContain("Marudhamani");
    expect(JSON.stringify(p)).not.toMatch(/award/i);
  });
});
