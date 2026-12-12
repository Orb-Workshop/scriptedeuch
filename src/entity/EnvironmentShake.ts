/**
   Entity Adapter for 'env_shake' cs2 entity.
*/
import type { Entity, EntFireOptions } from "cs_script/point_script";
import { default as EntityHelper } from "./EntityHelper";
import * as Util from "../util";

export const CLASSNAME = "env_shake";

export default class EnvironmentShake extends EntityHelper {
    constructor(entity: Entity) {
        super(entity);
    }

    public static From(e: Entity): EnvironmentShake {
        if (!Util.CheckClass(e, CLASSNAME))
            throw new Error(`EnvironmentShake - Classname Error: ${e?.GetClassName()}`);
        return new EnvironmentShake(e);
    }

    public static Find(r: RegExp | string): EnvironmentShake {
        // Overload with each entity helper
        const e = EntityHelper.FindByClassStrict(CLASSNAME, r);
        return new EnvironmentShake(e.raw);
    }

    public static FindAll(r: RegExp | string): Array<EnvironmentShake> {
        const es = EntityHelper.FindAllByClass(CLASSNAME, r);
        return es.map(e => new EnvironmentShake(e.raw));
    }

    // IO Event Inputs

    public StartShake(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "StartShake", ...opts });
    }

    public StopShake(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "StopShake", ...opts });
    }

    public Amplitude(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Amplitude", ...opts });
    }

    public Frequency(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Frequency", ...opts });
    }

}
