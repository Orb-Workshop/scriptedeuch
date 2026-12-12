/**
   Used to crawl over a Grid3D or SubGrid.
*/
import type GridType from "./GridType";
import GridError from "./GridError";

export default class GridLens<T> {
    parent: GridType<T>;

    x: number;
    y: number;
    z: number;

    constructor(parent: GridType<T>, x: number, y: number, z: number) {
	this.parent = parent;

	this.x = x;
	this.y = y;
	this.z = z;
    }

    clone(): GridLens<T> {
	return new GridLens<T>(this.parent, this.x, this.y, this.z);
    }

    get(): T {
	return this.parent.getAt(this.x, this.y, this.z);
    }

    set(v: T): void {
	this.parent.setAt(this.x, this.y, this.z, v);
    }

    isEqual(o: GridLens<T>): boolean {
	return (
	    this.parent === o?.parent &&
		this.x === o?.x &&
		this.y === o?.y &&
		this.z === o?.z);
    }

    top(): GridLens<T>|null {
	if (this.z >= this.parent.depth-1) return null;
	return new GridLens<T>(this.parent, this.x, this.y, this.z+1);
    }

    bottom(): GridLens<T>|null {
	if (this.z <= 0) return null;
	return new GridLens<T>(this.parent, this.x, this.y, this.z-1);
    }

    up(): GridLens<T>|null {
        if (this.y >= this.parent.height-1) return null;
        return new GridLens<T>(this.parent, this.x, this.y+1, this.z);
    }

    right(): GridLens<T>|null {
        if (this.x >= this.parent.width-1) return null;
        return new GridLens<T>(this.parent, this.x+1, this.y, this.z);
    }

    down(): GridLens<T>|null {
        if (this.y <= 0) return null;
        return new GridLens<T>(this.parent, this.x, this.y-1, this.z);
    }

    left(): GridLens<T>|null {
        if (this.x <= 0) return null;
        return new GridLens<T>(this.parent, this.x-1, this.y, this.z);
    }

    withOwner(g: GridType<T>): GridLens<T> {
	if (this.x >= g.width)
	    throw new GridError(`GridLens' new owner is out of bounds. x = ${this.x}`);
	if (this.y >= g.height)
	    throw new GridError(`GridLens' new owner is out of bounds. y = ${this.y}`);
	if (this.z >= g.depth)
	    throw new GridError(`GridLens' new owner is out of bounds. z = ${this.z}`);
	return new GridLens(g, this.x, this.y, this.z);
    }
}
