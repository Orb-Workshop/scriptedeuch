/**
   Entity Adapter for 'point_template'
*/
import type {
    Entity,
    Vector,
    QAngle,
} from "cs_script/point_script";
import EntityHelper from "./EntityHelper";
import * as Util from "../util";

const CLASSNAME = "point_template";

export default class PointTemplate extends EntityHelper {
    constructor(entity: Entity) {
        super(entity);
    }

    public static From(e: Entity): PointTemplate {
        if (!Util.CheckClass(e, CLASSNAME))
            throw new Error(`PointTemplate - Classname Error: ${e?.GetClassName()}`);
        return new PointTemplate(e);
    }

    public static Find(r: RegExp | string): PointTemplate {
        const e = EntityHelper.FindByClassStrict(CLASSNAME, r);
        return new PointTemplate(e.raw);
    }

    public static FindAll(r: RegExp | string): Array<PointTemplate> {
        const es = EntityHelper.FindAllByClass(CLASSNAME, r);
        return es.map(e => new PointTemplate(e.raw));
    }

    //
    // Adapters for PointTemplate
    // @see: https://www.source2.wiki/Scripting/Counter-Strike%202/cs_script/functionList?game=any#pointtemplate

    public override ForceSpawn(origin?: Vector, rotation?: QAngle): Entity[] {
        return this.raw.ForceSpawn(origin, rotation) ?? [];
    }

}
