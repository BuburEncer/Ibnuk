import { describe, expect, it } from "vitest";
import { platformKey, platformLabel, orderedLinks } from "../lib/platform";

describe("platformKey", () => {
  it("accepts http and https GitHub and Kaggle links", () => {
    expect(platformKey("https://github.com/BuburEncer")).toBe("github");
    expect(platformKey("https://www.kaggle.com/code/ibnuqayyim/demo")).toBe("kaggle");
    expect(platformKey("http://github.com/BuburEncer")).toBe("github");
  });

  it.each([
    "javascript://github.com/%0aalert(1)",
    "data://github.com/x",
    "file://github.com/etc/passwd",
    "JAVASCRIPT://github.com/x",
    "java\tscript://github.com/x",
    "https://github.com@evil.com/x",
    "https://github.com.evil.com/x",
  ])("rejects %j as a GitHub or Kaggle link", (url) => {
    expect(platformKey(url)).toBeNull();
  });
});

describe("orderedLinks", () => {
  it("puts GitHub first, Kaggle second, others after", () => {
    const links = orderedLinks([
      "https://www.kaggle.com/code/example/a",
      "https://github.com/example/b",
      "https://example.com/c",
    ]);
    expect(links).toEqual([
      "https://github.com/example/b",
      "https://www.kaggle.com/code/example/a",
      "https://example.com/c",
    ]);
  });

  it("drops nulls", () => {
    expect(orderedLinks([null, "https://github.com/example/b"])).toEqual([
      "https://github.com/example/b",
    ]);
  });
});

describe("platformLabel", () => {
  it("labels GitHub and Kaggle hosts", () => {
    expect(platformLabel("https://github.com/BuburEncer/fake-face-detector")).toBe("GitHub");
    expect(platformLabel("https://www.kaggle.com/code/ibnuqayyim/demo")).toBe("Kaggle");
  });

  it("falls back to a generic label for unknown or invalid hosts", () => {
    expect(platformLabel("https://example.com/demo")).toBe("Open project");
    expect(platformLabel("not-a-url")).toBe("Open project");
  });
});
