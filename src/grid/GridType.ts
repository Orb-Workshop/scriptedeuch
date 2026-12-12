/**
   Interface used by Grid3D and SubGrid.
*/
import type GridLens from "./GridLens";
import type SubGrid from "./SubGrid";

export default interface GridType<T> {
    width: number;
    height: number;
    depth: number;
    size(): number;
    index(x: number, y: number, z: number): number;
    forEachIndex(f: (i: number, j: number, k: number) => void): void;
    getAt(i: number, j: number, k: number): T;
    setAt(i: number, j: number, k: number, v: T): void;
    hasAt(i: number, j: number, k: number): boolean;
    locateElement(x: number, y: number, z: number): T;
    lens(x: number, y: number, z?: number): GridLens<T>;
    lensFromIndex(idx: number): GridLens<T>;
    subGrid(opts: { x?: number; y?: number; z?: number; width?: number; height?: number; depth?: number }): SubGrid<T>;
}
