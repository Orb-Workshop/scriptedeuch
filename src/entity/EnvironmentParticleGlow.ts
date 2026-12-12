/**
   Entity Adapter for 'env_particle_glow' cs2 entity.
*/
import type { Entity, EntFireOptions } from "cs_script/point_script";
import { default as EntityHelper } from "./EntityHelper";
import * as Util from "../util";

export const CLASSNAME = "env_particle_glow";

export default class EnvironmentParticleGlow extends EntityHelper {
    constructor(entity: Entity) {
        super(entity);
    }

    public static From(e: Entity): EnvironmentParticleGlow {
        if (!Util.CheckClass(e, CLASSNAME))
            throw new Error(`EnvironmentParticleGlow - Classname Error: ${e?.GetClassName()}`);
        return new EnvironmentParticleGlow(e);
    }

    public static Find(r: RegExp | string): EnvironmentParticleGlow {
        // Overload with each entity helper
        const e = EntityHelper.FindByClassStrict(CLASSNAME, r);
        return new EnvironmentParticleGlow(e.raw);
    }

    public static FindAll(r: RegExp | string): Array<EnvironmentParticleGlow> {
        const es = EntityHelper.FindAllByClass(CLASSNAME, r);
        return es.map(e => new EnvironmentParticleGlow(e.raw));
    }

    // IO Event Inputs

    public setcolortint(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "setcolortint", ...opts });
    }

    public setscale(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "setscale", ...opts });
    }

    public setalphascale(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "setalphascale", ...opts });
    }

    public Start(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Start", ...opts });
    }

    public Stop(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Stop", ...opts });
    }

    public StopPlayEndCap(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "StopPlayEndCap", ...opts });
    }

    public DestroyImmediately(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "DestroyImmediately", ...opts });
    }

    public SetControlPoint(x: number, y: number, z: number, opts: Partial<EntFireOptions> = {}): void {
        const value = [x, y, z].join(" ");
        this.FireIO({ input: "SetControlPoint", value, ...opts });
    }

}
