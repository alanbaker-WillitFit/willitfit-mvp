import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import TravelEssentials from "@/components/TravelEssentials";
import { visibleTravelEssentialCategories } from "@/data/travelEssentials";

describe("Travel Essentials fail-closed framework (hidden until commercials set)", () => {
  it("hides all categories when commercials unset", () => {
    expect(visibleTravelEssentialCategories).toHaveLength(0);
  });
  it("renders no category buttons and no affiliate/product links", () => {
    const markup = renderToStaticMarkup(<TravelEssentials />);
    expect((markup.match(/aria-haspopup="dialog"/g) ?? [])).toHaveLength(0);
    expect(markup).not.toMatch(/<a\b|https?:\/\/|£|\$/i);
    expect(markup).not.toMatch(/Packing Cubes|Power Banks|Travel Adapters|Luggage Scales|Travel Comfort|eSIM/);
  });
  it("does not advertise placeholder products", () => {
    const markup = renderToStaticMarkup(<TravelEssentials />);
    expect(markup).not.toMatch(/Recommendation coming soon/);
    expect(markup).not.toMatch(/verified product/);
  });
});
