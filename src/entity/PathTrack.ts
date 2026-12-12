/**
   Entity Adapter for 'path_track' cs2 entity.
*/
import type { Entity, EntFireOptions } from "cs_script/point_script";
import { default as EntityHelper } from "./EntityHelper";
import type { ConnectOutputCallback } from "./EntityHelper";
import * as Util from "../util";
import { default as BaseModelEntity } from "./BaseModelEntity";

export const CLASSNAME = "path_track";

export default class PathTrack extends BaseModelEntity {
    constructor(entity: Entity) {
        super(entity);
    }

    public static override From(e: Entity): PathTrack {
        if (!Util.CheckClass(e, CLASSNAME))
            throw new Error(`PathTrack - Classname Error: ${e?.GetClassName()}`);
        return new PathTrack(e);
    }

    public static override Find(r: RegExp | string): PathTrack {
        const e = EntityHelper.FindByClassStrict(CLASSNAME, r);
        return new PathTrack(e.raw);
    }

    public static override FindAll(r: RegExp | string): Array<PathTrack> {
        const es = EntityHelper.FindAllByClass(CLASSNAME, r);
        return es.map(e => new PathTrack(e.raw));
    }

    // IO Event Inputs

    public TogglePath(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "TogglePath", ...opts });
    }

    public EnablePath(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "EnablePath", ...opts });
    }

    public DisablePath(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "DisablePath", ...opts });
    }

    public ToggleAlternatePath(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "ToggleAlternatePath", ...opts });
    }

    public EnableAlternatePath(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "EnableAlternatePath", ...opts });
    }

    public DisableAlternatePath(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "DisableAlternatePath", ...opts });
    }

    // IO Event Outputs

    public OnPass(callback: ConnectOutputCallback): PathTrack {
        return this.On("OnPass", callback) as PathTrack;
    }

}
