/**
   Represents a collection of elements contained within the referenced
   Grid3D.

   The collection of elements is stored as a map of `GridLens`
   instances, by index. A GridView can be queried for element
   presence.

   Elements can be added/removed solely as a `GridLens` with `set` and `delete`

   It can be queried and manipulated with `forEachElement`. Parts of
   the SubView can be removed and inserted from with SubGrid's.

   Applications of SubViews. SubView's can be used as filters. They
   can be used to define different layers of a Grid as a sparse set of
   elements. Especially useful if the dataset cannot be represented by
   a SubGrid.

   # Example

   ```typescript
   let g = new Grid3D({ width: 10, height: 10, sentinel, 0 });
   let sv = g.subView();
   sv.insertGrid(g.subGrid({
     x: 4, y: 1, width: 2, height: 8,
   }));
   sv.insertGrid(g.subGrid({
     x: 2, y: 5, width: 6, height: 2,
   }));
   sv.forEachElement((e) => e.set(1));
   Display2D(g)
   ```
*/
import type Grid3D from "./Grid3D";
import SubGrid from "./SubGrid";
import GridLens from "./GridLens";
import GridError from "./GridError";
import { Point3, BBox3 } from "../math";
import { range } from "../util";

export default class SubView<T> {
    grid: Grid3D<T>;
    element_set: Set<number> = new Set();  // Set of grid indexes.

    constructor(grid: Grid3D<T>) {
	this.grid = grid;
    }

    add(idx: number): void {
	this.element_set.add(idx);
    }

    set(gl: GridLens<T>): void {
	if (gl.parent !== this.grid) throw new GridError("Grids do not match.");
	const idx = this.grid.index(gl.x, gl.y, gl.z);
	this.add(idx);
    }

    delete(gl: GridLens<T>): void {
	if (gl.parent !== this.grid) throw new GridError("Grids do not match.");
	const idx = this.grid.index(gl.x, gl.y, gl.z);
	this.element_set.delete(idx);
    }

    has(gl: GridLens<T>): boolean {
	const idx = this.grid.index(gl.x, gl.y, gl.z);
	return this.element_set.has(idx);
    }

    hasIndex(x: number, y: number, z: number = 0): boolean {
	const idx = this.grid.index(x, y, z);
	return this.element_set.has(idx);
    }

    get(x: number, y: number, z: number = 0): GridLens<T>|null {
	if (this.hasIndex(x, y, z))
	    return this.grid.lens(x, y, z);
	return null;
    }

    clone(): SubView<T> {
	let sv = this.grid.subView();
	this.forEachElement(e => sv.set(e));
	return sv;
    }

    clear(): SubView<T> {
	this.element_set.clear();
	return this;
    }

    isEmpty(): boolean {
	return this.element_set.size <= 0;
    }

    get size(): number {
	return this.element_set.size;
    }

    insertGrid(g: SubGrid<T>): SubView<T> {
	g.forEachGlobalIndex((i: number, j: number, k: number) => {
	    const l = this.grid.lens(i, j, k);
	    this.set(l);
	});
	return this;
    }

    removeGrid(g: SubGrid<T>): SubView<T> {
	g.forEachGlobalIndex((i, j, k) => {
	    const l = this.grid.lens(i, j, k);
	    this.delete(l);
	});
	return this;
    }

    forEachElement(f: (e: GridLens<T>) => void): SubView<T> {
	this.element_set.forEach((value) => f(this.grid.lensFromIndex(value)));
	return this;
    }

    /**
       Returns the GridView with the given GridType as it's parent.
     */
    withOwner(g: Grid3D<T>): SubView<T> {
	const sv = g.subView();
	this.forEachElement((e) => {
	    sv.set(e.withOwner(g));
	});
	return sv;
    }

    translate(x: number, y: number, z: number = 0): SubView<T> {
	const sv = this.grid.subView();
	this.forEachElement((e) => {
	    const l = this.grid.lens(e.x + x, e.y + y, e.z + z);
	    sv.set(l);
	});
	return sv;
    }

    union(inn: SubView<T>): SubView<T> {
	const sv = this.withOwner(this.grid); // clone
	sv.element_set = sv.element_set.union(inn.element_set);
	return sv;
    }

    intersection(inn: SubView<T>): SubView<T> {
	const sv = this.withOwner(this.grid);
	sv.element_set = sv.element_set.intersection(inn.element_set);
	return sv;
    }

    difference(inn: SubView<T>): SubView<T> {
	const sv = this.withOwner(this.grid);
	sv.element_set = sv.element_set.difference(inn.element_set);
	return sv;
    }

    isDisjointFrom(inn: SubView<T>): boolean {
	const sv = this.withOwner(this.grid);
	return sv.element_set.isDisjointFrom(inn.element_set);
    }

    isSubsetOf(inn: SubView<T>): boolean {
	const sv = this.withOwner(this.grid);
	return sv.element_set.isSubsetOf(inn.element_set);
    }

    isSupersetOf(inn: SubView<T>): boolean {
	const sv = this.withOwner(this.grid);
	return sv.element_set.isSupersetOf(inn.element_set);
    }

    symmetricDifference(inn: SubView<T>): SubView<T> {
	const sv = this.withOwner(this.grid);
	sv.element_set = sv.element_set.symmetricDifference(inn.element_set);
	return sv;
    }

    /**
       Represents the center point of the subview indexes. It is based
       on the mean average of each coordinate axis.
     */
    centerPoint(): Point3 {
	let x_total = 0;
	let y_total = 0;
	let z_total = 0;
	let count = 0;
	this.forEachElement((e) => {
	    x_total += e.x;
	    y_total += e.y;
	    z_total += e.z;
	    count += 1;
	});
	const x = Math.floor(x_total / count);
	const y = Math.floor(y_total / count);
	const z = Math.floor(z_total / count);

	return new Point3(x, y, z);
    }

    /*
      Returns a BBox3 Bounding Box object, which has dimensions big
      enough to hold all elements of the SubView.
     */
    toBBox3(): BBox3 {
	let x_min = Number.MAX_SAFE_INTEGER;
	let x_max = 0;
	let y_min = Number.MAX_SAFE_INTEGER;
	let y_max = 0;
	let z_min = Number.MAX_SAFE_INTEGER;
	let z_max = 0;
	this.forEachElement((e) => {
	    if (e.x < x_min) x_min = e.x;
	    if (e.x > x_max) x_max = e.x;

	    if (e.y < y_min) y_min = e.y;
	    if (e.y > y_max) y_max = e.y;

	    if (e.z < z_min) z_min = e.z;
	    if (e.z > z_max) z_max = e.z;
	});

	const x = x_min;
	const y = y_min;
	const z = z_min;
	const w = x_max - x_min + 1;
	const h = y_max - y_min + 1;
	const d = z_max - z_min + 1;

	return new BBox3(x, y, z, w, h, d);
    }

    /*
      Returns true if the given offset and dimension can be
      represented in the populated SubView
    */
    fitsChunk(x: number, y: number, z: number, width: number, height: number, depth: number): boolean {
	const opts = { x, y, z, width, height, depth };
	if (!this.grid.fitsSubGrid(opts)) return false;
	const sv = this.grid.subGrid(opts).toPopulatedSubView();
	return sv.isSubsetOf(this);
    }

    /*
      Attempts to find a vacant space in SubView that can hold a
      SubGrid with the given dimensions, or returns null.
    */
    findChunk(width: number, height: number, depth: number = 1): SubGrid<T> | null {
	const sv_bb = this.toBBox3();

	// return null for obvious chunk sizes that don't fit
	if (width > sv_bb.w) return null;
	if (height > sv_bb.h) return null;
	if (depth > sv_bb.d) return null;

	const x_min = sv_bb.x;
	const x_max = sv_bb.x + sv_bb.w - width;
	const y_min = sv_bb.y;
	const y_max = sv_bb.y + sv_bb.h - height;
	const z_min = sv_bb.z;
	const z_max = sv_bb.z + sv_bb.d - depth;

	for (let k = z_min; k <= z_max; k++) {
	    for (let j = y_min; j <= y_max; j++) {
		for (let i = x_min; i <= x_max; i++) {
		    if (this.fitsChunk(i, j, k, width, height, depth))
			return this.grid.subGrid({ x: i, y: j, z: k, width, height, depth });
		}
	    }
	}
	return null;
    }

    /**
       TODO: Come up with a better 2d/3d bin-packing algorithm.
       Will return an array of SubGrids that fit within the SubView of elements.

       Defining the width, height or depth determines the constraints
       for how wide, long and tall the SubGrids can be. Unconstrained
       dimensions will attempt to fit the biggest possible SubGrids to
       populate the SubView.

       Notes:

       - For example, `sv.chunks({ width: 1 })` would return strips of
         SubGrids that have a width of 1, and varying unconstrained
	 maxima heights and maxima depths. It will attempt to create
         the fewest number of subgrids to fill the subview within the
         given constraints.
    */
    chunks(opts: { width?: number, height?: number, depth?: number } = {}): Array<SubGrid<T>> {
	const width = opts.width ?? null;
	const height = opts.height ?? null;
	const depth = opts.depth ?? null;

	let sv = this.clone();
	const sv_bb = sv.toBBox3();

	// Generate the dimensional shapes that we'll be checking against the SubView
	const w_listing = (width === null) ? range(sv_bb.w, 1) : [ width ];
	const h_listing = (height === null) ? range(sv_bb.h, 1) : [ height ];
	const d_listing = (depth === null) ? range(sv_bb.d, 1) : [ depth ];

	let chunk_listing: Array<SubGrid<T>> = [];
	// Iterate over different dimensional shapes to iteratively try out over each section of subview
	d_listing.forEach((d) => {
	    h_listing.forEach((h) => {
		w_listing.forEach((w) => {
		    while(true) {
			// For each offset of the dimensional shape that fits within the subview bounds
			const chunk = sv.findChunk(w, h, d);
			if (chunk !== null) {
			    chunk_listing.push(chunk);
			    sv.removeGrid(chunk);
			    continue;
			}
			break;
		    }
		});
	    });
	});
	return chunk_listing;
    }

    private firstElement(): GridLens<T>|null {
	const it = this.element_set.values();
	const index = it.next().value; // first value
	if (index === undefined) return null;
	return this.grid.lensFromIndex(index);
    }

    /**
       Will create a SubGrid that populates the biggest area around
       `elem`, where `elem` is an element within the subview providing
       initial placement.
     */
    inflateElement(elem: GridLens<T>): SubGrid<T> {
	if (!this.hasIndex(elem.x, elem.y, elem.z)) throw new Error("Initial element does not exist in the SubView.");

	let width = 1;
	let height = 1;
	let depth = 1;
	let x = elem.x;
	let y = elem.y;
	let z = elem.z;

	while(true) {
	    let bcontinue = false;

	    // Expand Width
	    if (this.fitsChunk(x, y, z, width+1, height, depth)) {
		width += 1;
		bcontinue = true;
	    }
	    if (this.fitsChunk(x-1, y, z, width+1, height, depth)) {
		x -= 1;
		width += 1;
		bcontinue = true;
	    }

	    // Expand Height
	    if (this.fitsChunk(x, y, z, width, height+1, depth)) {
		height += 1;
		bcontinue = true;
	    }

	    if (this.fitsChunk(x, y-1, z, width, height+1, depth)) {
		y -= 1;
		height += 1;
		bcontinue = true;
	    }

	    // Expand Depth
	    if (this.fitsChunk(x, y, z, width, height, depth+1)) {
		depth += 1;
		bcontinue = true;
	    }

	    if (this.fitsChunk(x, y, z-1, width, height, depth+1)) {
		z -= 1;
		depth += 1;
		bcontinue = true;
	    }

	    if (!bcontinue) break;
	}

	return this.grid.subGrid({ x, y, z, width, height, depth });
    }

    /**
       MaxRect Implementation. Faster Bin-Packing.
    */
    maxRects(): Array<SubGrid<T>> {
	let sv = this.clone();
	let rect_listing: Array<SubGrid<T>> = [];

	while(true) {
	    const elem = sv.firstElement();
	    if (elem === null) break;
	    const sg = sv.inflateElement(elem);
	    sv.removeGrid(sg);
	    rect_listing.push(sg);
	}
	return rect_listing;
    }
}
