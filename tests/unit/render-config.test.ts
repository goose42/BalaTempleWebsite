import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";

interface RenderBlueprint {
  services: Array<{
    type: string;
    runtime?: string;
    name: string;
    buildCommand: string;
    staticPublishPath: string;
    routes?: Array<{ type: string; source: string; destination: string }>;
    headers?: Array<{ path: string; name: string; value: string }>;
  }>;
}

const blueprint = parse(
  readFileSync(resolve(process.cwd(), "render.yaml"), "utf8"),
) as RenderBlueprint;

const service = blueprint.services[0];

describe("render.yaml blueprint", () => {
  it("defines a single static site built from the Next.js export", () => {
    expect(blueprint.services).toHaveLength(1);
    expect(service).toMatchObject({
      type: "web",
      runtime: "static",
      name: "bala-temple-website",
      buildCommand: "npm ci && npm run build",
      staticPublishPath: "./out",
    });
  });

  it("redirects legacy Wix URLs", () => {
    expect(service.routes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          type: "redirect",
          source: "/events-page",
          destination: "/events",
        }),
        expect.objectContaining({
          type: "redirect",
          source: "/events-1/*",
          destination: "/events",
        }),
        expect.objectContaining({
          type: "redirect",
          source: "/single-post/*",
          destination: "/newsroom",
        }),
      ]),
    );
  });

  it("configures security and static asset cache headers", () => {
    expect(service.headers).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          path: "/*",
          name: "X-Content-Type-Options",
          value: "nosniff",
        }),
        expect.objectContaining({
          path: "/*",
          name: "Referrer-Policy",
          value: "strict-origin-when-cross-origin",
        }),
        expect.objectContaining({
          path: "/_next/static/*",
          name: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        }),
      ]),
    );
  });
});
