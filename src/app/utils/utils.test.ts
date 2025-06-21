import { describe, test, expect } from "vitest";
import fs from "fs";
import path from "path";
import os from "os";
import { getPosts } from "./utils";

describe("getPosts", () => {
  test("returns empty tag when missing", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "mdx-test-"));
    const postsDir = path.join(tmpDir, "posts");
    fs.mkdirSync(postsDir, { recursive: true });
    const filePath = path.join(postsDir, "test.mdx");
    fs.writeFileSync(
      filePath,
      `---\ntitle: Test\nsummary: Test summary\npublishedAt: \"2024-01-01\"\n---\nContent`
    );

    const relative = path.relative(process.cwd(), postsDir);
    const posts = getPosts([relative]);
    expect(posts[0].metadata.tag).toBe("");

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });
});
