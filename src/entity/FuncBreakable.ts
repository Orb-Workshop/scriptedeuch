/**
   Entity Adapter for 'func_breakable'
*/
import type {
    Entity,
    EntFireOptions,
} from "cs_script/point_script";
import * as Util from "../util";
import { default as EntityHelper } from "./EntityHelper";
import type { ConnectOutputCallback } from "./EntityHelper";
import BaseModelEntity from "./BaseModelEntity";


export const CLASSNAME = "func_breakable";
export default class FuncBreakable extends BaseModelEntity {
    constructor(entity: Entity) {
        super(entity);
    }

    public static override From(e: Entity): FuncBreakable {
        if (!Util.CheckClass(e, CLASSNAME))
            throw new Error(`FuncBreakable - Classname Error: ${e?.GetClassName()}`);
        return new FuncBreakable(e);
    }

    public static override Find(r: RegExp | string): FuncBreakable {
        const e = EntityHelper.FindByClassStrict(CLASSNAME, r);
        return new FuncBreakable(e.raw);
    }

    public static override FindAll(r: RegExp | string): Array<FuncBreakable> {
        // Overload with each entity helper
        const es = EntityHelper.FindAllByClass(CLASSNAME, r);
        return es.map(e => new FuncBreakable(e.raw));
    }

    // IO Event Inputs
    public Break(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Break", ...opts });
    }

    public override SetHealth(value: number, opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "SetHealth", value, ...opts });
    }

    public AddHealth(value: number, opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "AddHealth", value, ...opts });
    }

    public RemoveHealth(value: number, opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "RemoveHealth", value, ...opts });
    }

    public SetMass(value: number, opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "SetMass", value, ...opts });
    }

    // IO Event Outputs
    public OnBreak(callback: ConnectOutputCallback): FuncBreakable {
        return this.On("OnBreak", callback) as FuncBreakable;
    }

    // IO Event Outputs
    public OnHealthChanged(callback: ConnectOutputCallback): FuncBreakable {
        return this.On("OnHealthChanged", callback) as FuncBreakable;
    }

}
