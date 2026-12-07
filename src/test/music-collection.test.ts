import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import collection from "@/data/eddy-kenzo.json";
import { routeTree } from "@/routeTree.gen";

const expectedFirstUrl = "https://maasokulutimbe.b-cdn.net/music/2026/001%20-%20Eddy%20Kenzo/2020_Tweni_Tweni__-_Eddy_Kenzo%5BAudio_Promo%5D(256k).mp3";
const expectedLastUrl = "https://maasokulutimbe.b-cdn.net/music/2026/001%20-%20Eddy%20Kenzo/Zigido-Eddy_Kenzo%5BOfficial%5D(360p).mp3";

describe("Eddy Kenzo music collection", () => {
  it("stores all 152 supplied Bunny links exactly once", () => {
    expect(collection.tracks).toHaveLength(152);
    expect(new Set(collection.tracks.map((track) => track.audioUrl)).size).toBe(152);
    expect(collection.tracks[0]?.audioUrl).toBe(expectedFirstUrl);
    expect(collection.tracks.at(-1)?.audioUrl).toBe(expectedLastUrl);
  });

  it("gives every track playable metadata and a unique ID", () => {
    expect(new Set(collection.tracks.map((track) => track.id)).size).toBe(152);
    for (const track of collection.tracks) {
      expect(track.title.length).toBeGreaterThan(0);
      expect(track.artist).toBe("Eddy Kenzo");
      expect(track.audioUrl).toMatch(/^https:\/\/maasokulutimbe\.b-cdn\.net\/.+\.mp3$/i);
    }
  });

  it("matches the Eddy Kenzo collection page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/eddykenzo");
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
