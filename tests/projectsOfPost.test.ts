import { describe, expect, it } from "vitest";
import { projectsOfPost } from "@/utils/content/projects";

const project = (id: string, ...posts: string[]) => ({
  id,
  data: { relatedPosts: posts.map(post => ({ id: post })) },
});

describe("projectsOfPost", () => {
  const projects = [
    project("starglow", "2026/starglow", "2026/fonts"),
    project("meter", "2026/fonts"),
    project("quiet"),
  ];

  it("returns the projects that list the post", () => {
    expect(projectsOfPost(projects, "2026/fonts").map(p => p.id)).toEqual([
      "starglow",
      "meter",
    ]);
    expect(projectsOfPost(projects, "2026/starglow").map(p => p.id)).toEqual([
      "starglow",
    ]);
  });

  it("returns nothing for a post no project lists", () => {
    expect(projectsOfPost(projects, "2026/other")).toEqual([]);
  });
});
