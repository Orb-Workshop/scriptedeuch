/**
   Entity Adapter for 'LogicRelay'
*/

import type { Entity, EntFireOptions } from "cs_script/point_script";
import * as Util from "../util";
import { default as EntityHelper } from "./EntityHelper";
import type { ConnectOutputCallback } from "./EntityHelper";


export const CLASSNAME = "logic_relay";
export default class LogicRelay extends EntityHelper {
    constructor(entity: Entity) {
        super(entity);
    }

    public static From(e: Entity): LogicRelay {
        if (!Util.CheckClass(e, CLASSNAME))
            throw new Error(`LogicRelay - Classname Error: ${e?.GetClassName()}`);
        return new LogicRelay(e);
    }

    public static Find(r: RegExp | string): LogicRelay {
        const e = EntityHelper.FindByClassStrict(CLASSNAME, r);
        return new LogicRelay(e.raw);
    }

    public static FindAll(r: RegExp | string): Array<LogicRelay> {
        // Overload with each entity helper
        const es = EntityHelper.FindAllByClass(CLASSNAME, r);
        return es.map(e => new LogicRelay(e.raw));
    }

    // IO Event Inputs
    public Enable(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Enable", ...opts });
    }

    public Disable(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Disable", ...opts });
    }

    public Toggle(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Toggle", ...opts });
    }

    public Trigger(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Trigger", ...opts });
    }

    public CancelPending(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "CancelPending", ...opts });
    }

    // IO Event Outputs
    public OnTrigger(callback: ConnectOutputCallback): LogicRelay {
        return this.On("OnTrigger", callback) as LogicRelay;
    }

    public OnKilled(callback: ConnectOutputCallback): LogicRelay {
        return this.On("OnKilled", callback) as LogicRelay;
    }

    public OnSpawn(callback: ConnectOutputCallback): LogicRelay {
        return this.On("OnSpawn", callback) as LogicRelay;
    }

}
