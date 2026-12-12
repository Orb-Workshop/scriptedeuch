/**
   Resembles a soft reference to a section of a Grid3D. Includes
   methods to easily navigate and compare between SubGrids.
*/
import { BBox3 } from "../math";
import GridLens from "./GridLens";
import GridError from "./GridError";
import SubView from "./SubView";
import type GridType from "./GridType";
import type Grid3D from "./Grid3D";

export default class SubGrid<T = number> implements GridType<T> {
    parent: Grid3D<T>;

    x: number;
    y: number;
    z: number;

    width: number;
    height: number;
    depth: number;

    constructor(obj: {
        parent: Grid3D<T>;
        x: number;
        y: number;
        z?: number;
        width?: number;
        height?: number;
        depth?: number;
    }) {
        this.parent = obj.parent;
        this.x = obj.x;
        this.y = obj.y;
        this.z = obj.z ?? 0;
        this.width = obj.width ?? 1;
        this.height = obj.height ?? 1;
        this.depth = obj.depth ?? 1;
    }

    getAt(i: number, j: number, k: number = 0): T {
        return this.parent.getAt(i + this.x,
                                 j + this.y,
                                 k + this.z);
    }

    getAtIndex(idx: number): T {
        return this.parent.getAtIndex(idx);
    }

    setAt(i: number, j: number, k: number, value: T): void {
        this.parent.setAt(i + this.x,
                          j + this.y,
                          k + this.z,
			  value);
    }

    hasAt(i: number, j: number, k: number = 0): boolean {
	return this.parent.hasAt(i + this.x,
				 j + this.y,
				 k + this.z);
    }

    locateElement(i: number, j: number, k: number): T {
	return this.parent.locateElement(i + this.x,
					 j + this.y,
					 k + this.z);
    }

    /**
       Returns true if a SubGrid with the given attributes will fit
       within the current SubGrid
     */
    fitsSubGrid(opts: { x?: number; y?: number; z?: number; width?: number; height?: number; depth?: number }): boolean {
        const {
            x = 0,
            y = 0,
            z = 0,
            width = 1,
            height = 1,
            depth = 1,
        } = opts;
	if (x < 0) return false
	if (x > this.width-1) return false;
	if (y < 0) return false;
	if (y > this.height-1) return false;
	if (z < 0) return false;
	if (z > this.depth-1) return false;

	if (x + width > this.width)
	    return false;
	if (y + height > this.height)
	    return false;
	if (z + depth > this.depth)
	    return false;

	return true;
    }

    size(): number {
        return this.width * this.height * this.depth;
    }

    /*
      Note:

      - Index is based on the parent Grid3D.
     */
    index(i: number, j: number, k: number): number {
        return this.parent.index(
            i + this.x,
            j + this.y,
            k + this.z,
        );
    }

    // Represents the SubGrid Local Index.
    forEachIndex(f: (i: number, j: number, k: number) => void): void {
        for (let k = 0; k < this.depth; k++) {
            for (let j = 0; j < this.height; j++) {
                for (let i = 0; i < this.width; i++) {
                    f.bind(this)(i, j, k);
                }
            }
        }
    }

    // Represents the Grid3D Global Index
    forEachGlobalIndex(f: (i: number, j: number, k: number) => void): void {
        this.forEachIndex((i: number, j: number, k: number) => {
            f(i+this.x, j+this.y, k+this.z);
        });
    }

    subGrid(opts: { x?: number; y?: number; z?: number; width?: number; height?: number; depth?: number }): SubGrid<T> {
	const {
	    x = 0,
	    y = 0,
	    z = 0,
	    width = 1,
	    height = 1,
	    depth = 1,
	} = opts;

	return this.parent.subGrid({
	    x: this.x + x,
	    y: this.y + y,
	    z: this.z + z,
	    width, height, depth,
	});
    }

    /*
       BBox3 Functionality between SubGrids.
    */
    toBBox3(): BBox3 {
	return new BBox3(this.x, this.y, this.z,
			 this.width, this.height, this.depth);
    }

    /*
      Sets the owner of the SubGrid.

      TODO: make sure it can fit in the new owner's grid
     */
    setOwner(owner: Grid3D<T>): SubGrid<T> {
	return new SubGrid<T>({
	    parent: owner,
	    x: this.x,
	    y: this.y,
	    z: this.z,
	    width: this.width,
	    height: this.height,
	    depth: this.depth,
	});
    }

    /*
      Returns a 'GridLens' instance. Useful for crawling/navigating the Grid3D space.
     */
    lens(x: number, y: number, z: number = 0): GridLens<T> {
	if (x < 0)
	    throw new GridError(`GridLens 'x' value is out of bounds (<). x = ${x}`);
	if (x > this.width-1)
	    throw new GridError(`GridLens 'x' value is out of bounds (>). x = ${x}`);
	if (y < 0)
	    throw new GridError(`GridLens 'y' value is out of bounds (<). y = ${y}`);
	if (y > this.height-1)
	    throw new GridError(`GridLens 'y' value is out of bounds (>). y = ${y}`);
	if (z < 0)
	    throw new GridError(`GridLens 'z' value is out of bounds (<). z = ${z}`);
	if (z > this.depth-1)
	    throw new GridError(`GridLens 'z' value is out of bounds (>). z = ${z}`);
	return new GridLens<T>(this, x, y, z);
    }

    lensFromIndex(idx: number): GridLens<T> {
	const w = this.width;
	const h = this.height;
	let v = Math.floor(idx);

	const z = Math.floor(v / (w * h));
	v = v % (w * h);
	const y = Math.floor(v / w);
	const x = v % w;

	return this.lens(x, y, z);
    }

    /*
      Returns a 'SubView' instance based on the parent Grid3D. Useful
      for non-square datasets that exist in the Grid3D.

      Note:

      - Resulting SubView is not populated. It is an empty SubView based on the parent.
    */
    subView(): SubView<T> {
	return new SubView<T>(this.parent);
    }

    /*
      Returns a 'SubView' instance based on the parent Grid3D. It is
      populated with all indexes contained in the SubGrid.
     */
    toPopulatedSubView(): SubView<T> {
	let sv = this.subView();
	this.forEachIndex((i, j, k) => {
	    sv.add(this.index(i, j, k));
	});
	return sv;
    }
}
