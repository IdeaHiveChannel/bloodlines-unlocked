import { describe, expect, it } from "vitest";
import { procedureStages, stageIndex, stageProgress } from "./procedure-stages";
import { pointOnPath } from "./procedure-geometry";

describe("procedure stage controller", () => {
  it("covers all 13 procedure scenes", () => {
    expect(Object.keys(procedureStages)).toHaveLength(13);
    expect(procedureStages.angioplasty).toHaveLength(7);
    expect(procedureStages.prostate).toHaveLength(7);
    expect(procedureStages.fibroid).toHaveLength(7);
  });
  it("selects exactly one stage on either side of every boundary", () => {
    for (const stages of Object.values(procedureStages)) {
      for (let i = 1; i < stages.length; i++) {
        expect(stageIndex(i / stages.length - 0.00001, stages.length)).toBe(i - 1);
        expect(stageIndex(i / stages.length + 0.00001, stages.length)).toBe(i);
      }
    }
  });
  it("keeps the completed stage visible at the final endpoint", () => {
    expect(stageIndex(1, 7)).toBe(6);
    expect(stageIndex(1.2, 6)).toBe(5);
    expect(stageIndex(-0.2, 6)).toBe(0);
  });
  it("scroll stage midpoints never cross into the next explanation", () => {
    for (const stages of Object.values(procedureStages)) {
      stages.forEach((_, i) => {
        expect(stageIndex(stageProgress(i, stages.length), stages.length)).toBe(i);
      });
    }
  });
  it("reverses to the correct stage rather than retaining a stale completed step", () => {
    expect([1, 0.7, 0.3, 0].map((p) => stageIndex(p, 6))).toEqual([5, 4, 1, 0]);
  });
});
describe("connected devices and particle paths", () => {
  const artery = "M50,310 C180,310 260,310 550,310";
  it("places the device tip exactly at its measured shaft endpoint", () => {
    expect(pointOnPath(artery, 0).x).toBe(50);
    expect(pointOnPath(artery, 1).x).toBe(550);
    expect(pointOnPath(artery, 0.53).x).toBeCloseTo(315, 0);
    expect(pointOnPath(artery, 0.53).y).toBe(310);
  });
  it("clamps device and particle trajectories within the prescribed path", () => {
    expect(pointOnPath(artery, -1)).toEqual(pointOnPath(artery, 0));
    expect(pointOnPath(artery, 2)).toEqual(pointOnPath(artery, 1));
  });
  it("withdraws a laser fibre toward the lower venous access", () => {
    const vein = "M225,520 C215,400 225,250 230,125";
    expect(pointOnPath(vein, 1).y).toBe(125);
    expect(pointOnPath(vein, 0.5).y).toBeGreaterThan(pointOnPath(vein, 1).y);
    expect(pointOnPath(vein, 0).y).toBe(520);
  });
  it("delivers embolic material from the catheter endpoint to the distal feeding vessel", () => {
    const feeder = "M370,270 C390,247 400,229 427,226";
    expect(pointOnPath(feeder, 0)).toMatchObject({ x: 370, y: 270 });
    expect(pointOnPath(feeder, 1)).toMatchObject({ x: 427, y: 226 });
  });
});
