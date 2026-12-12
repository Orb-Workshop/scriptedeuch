/**
   Entity Adapter for 'env_fade' cs2 entity.
*/
import type { Entity, EntFireOptions } from "cs_script/point_script";
import { default as EntityHelper } from "./EntityHelper";
import * as Util from "../util";

export const CLASSNAME = "env_fade";

export default class EnvironmentFade extends EntityHelper {
    constructor(entity: Entity) {
        super(entity);
    }

    public static From(e: Entity): EnvironmentFade {
        if (!Util.CheckClass(e, CLASSNAME))
            throw new Error(`EnvironmentFade - Classname Error: ${e?.GetClassName()}`);
        return new EnvironmentFade(e);
    }

    public static Find(r: RegExp | string): EnvironmentFade {
        // Overload with each entity helper
        const e = EntityHelper.FindByClassStrict(CLASSNAME, r);
        return new EnvironmentFade(e.raw);
    }

    public static FindAll(r: RegExp | string): Array<EnvironmentFade> {
        const es = EntityHelper.FindAllByClass(CLASSNAME, r);
        return es.map(e => new EnvironmentFade(e.raw));
    }

    // IO Event Inputs

    public Fade(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Fade", ...opts });
    }
}
