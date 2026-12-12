/**
   PathFinding on Grid3D or SubGrid
*/
import Grid3D from "./Grid3D";
import type GridType from "./GridType";

export type CostFunction = (ctx: PathFinding, e1: PathElement, e2: PathElement) => number;

export interface ShortestPathsOptions {
    x: number;
    y: number;
    z?: number;
    costFunction?: CostFunction;
}

export default class PathFinding {
    base_grid: GridType<unknown>;

    constructor(base_grid: GridType<unknown>) {
	this.base_grid = base_grid;
    }

    getShortestPaths(opts: ShortestPathsOptions): PathResult {
	const {
	    x, y, z = 0,
	    costFunction = defaultCostFunction,
	} = opts;
	let path_grid = this.generatePathGrid();
	let starting_node = path_grid.getAt(x, y, z);
        starting_node.sentinel = 0;
        this.calculateCost(path_grid, x, y, z, costFunction);
        let unvisited_nodes: Array<PathElement> = [];
        do {
            unvisited_nodes = [];
            path_grid.forEachIndex((i, j, k) => {
                const element = path_grid.getAt(i, j, k);
                if (!element.visited && element.sentinel !== null)
                    unvisited_nodes.push(element);
            });
            unvisited_nodes.forEach((element) => this.calculateCost(
                path_grid, element.x, element.y, element.z, costFunction));
        } while (unvisited_nodes.length > 0);

	return new PathResult({
	    path_grid,
	    starting_point: [x, y, z],
	});
    }

    private generatePathGrid(): Grid3D<PathElement> {
        let g = new Grid3D<PathElement>({
            width: this.base_grid.width,
            height: this.base_grid.height,
            depth: this.base_grid.depth,
            sentinel: null as unknown as PathElement,
        });
        g.forEachIndex((i, j, k) => {
            g.setAt(i, j, k, new PathElement({
                path_grid: g,
                x: i,
                y: j,
                z: k,
            }));
        });
        return g;
    }

    private calculateCost(path_grid: Grid3D<PathElement>,
                          x: number,
                          y: number,
                          z: number,
                          costFunction: CostFunction,
                         ): void {
        let element = path_grid.getAt(x, y, z);
        element.visited = true;

        const compFunction = (e1: PathElement, e2: PathElement): void => {
            if (e2.visited) return;
            let traversal_cost = (e1.sentinel ?? 0) + costFunction(this, e1, e2);
            if (e2.sentinel === null || traversal_cost <= e2.sentinel) {
                e2.sentinel = traversal_cost;
                e2.parent = e1;
            }
        }

        const top = element.top();
        if (top !== null)
            compFunction(element, top);
        const bottom = element.bottom();
        if (bottom !== null)
            compFunction(element, bottom);
        const up = element.up();
        if (up !== null)
            compFunction(element, up);
        const right = element.right();
        if (right !== null)
            compFunction(element, right);
        const down = element.down();
        if (down !== null)
            compFunction(element, down);
        const left = element.left();
        if (left !== null)
            compFunction(element, left);
    }
}

export class PathElement {
    // path
    parent: PathElement | null = null; // Path Lowest Cost Parent
    sentinel: number | null = null;
    visited: boolean = false;
    // grid location of path element (x, y, z)
    path_grid: Grid3D<PathElement>; // Parent Grid
    x: number;
    y: number;
    z: number;

    constructor(obj: { path_grid: Grid3D<PathElement>; x: number; y: number; z: number }) {
        this.path_grid = obj.path_grid;
        this.x = obj.x;
        this.y = obj.y;
        this.z = obj.z;
    }

    top(): PathElement|null {
        if (this.z >= this.path_grid.depth-1) return null;
        return this.path_grid.getAt(this.x, this.y, this.z+1);
    }

    bottom(): PathElement|null {
        if (this.z <= 1) return null;
        return this.path_grid.getAt(this.x, this.y, this.z-1);
    }

    up(): PathElement|null {
        if (this.y >= this.path_grid.height-1) return null;
        return this.path_grid.getAt(this.x, this.y+1, this.z);
    }

    right(): PathElement|null {
        if (this.x >= this.path_grid.width-1) return null;
        return this.path_grid.getAt(this.x+1, this.y, this.z);
    }

    down(): PathElement|null {
        if (this.y <= 1) return null;
        return this.path_grid.getAt(this.x, this.y-1, this.z);
    }

    left(): PathElement|null {
        if (this.x <= 1) return null;
        return this.path_grid.getAt(this.x-1, this.y, this.z);
    }
}

/**
   PathResult object can be used to generate the shortest paths to the
   starting point, which is generated with
   `PathFinding.getShortestPath`.
 */
export class PathResult {
    path_grid: Grid3D<PathElement>;
    starting_point: [number, number, number];

    constructor(obj: { path_grid: Grid3D<PathElement>; starting_point: [number, number, number] }) {
	this.path_grid = obj.path_grid;
	this.starting_point = obj.starting_point;
    }

    getPathTo(x: number, y: number, z: number = 0): Array<PathElement> {
	const [px, py, pz] = this.starting_point;
	const starting_point = this.path_grid.getAt(px, py, pz);
	const ending_point = this.path_grid.getAt(x, y, z);
	let current_point = ending_point;
	let path_listing: Array<PathElement> = [];
	while(true) {
	    path_listing.push(current_point);
	    if (current_point === starting_point) break;
	    const parent = current_point.parent;
	    if (parent === null) break;
	    current_point = parent;
	}
	path_listing.reverse();
	return path_listing;
    }
}

/**
   Default Cost Function.

   Cost is evaluated based on the value of the grid element.

   Notes:

   - Meant to be used for value grids, where the value is the cost.
 */
function defaultCostFunction(ctx: PathFinding, _e1: PathElement, e2: PathElement): number {
    const base_grid = ctx.base_grid;

    const value = base_grid.getAt(e2.x, e2.y, e2.z);
    if (typeof value == "number")
	return value;
    return 1;
}
