/**
   Entity Adapter for 'func_button' cs2 entity.
*/
import type { Entity, EntFireOptions } from "cs_script/point_script";
import { default as EntityHelper } from "./EntityHelper";
import type { ConnectOutputCallback } from "./EntityHelper";
import * as Util from "../util";
import { default as BaseModelEntity } from "./BaseModelEntity";

export const CLASSNAME = "func_button";

export default class FuncButton extends BaseModelEntity {
    constructor(entity: Entity) {
        super(entity);
    }

    public static override From(e: Entity): FuncButton {
        if (!Util.CheckClass(e, CLASSNAME))
            throw new Error(`FuncButton - Classname Error: ${e?.GetClassName()}`);
        return new FuncButton(e);
    }

    public static override Find(r: RegExp | string): FuncButton {
        // Overload with each entity helper
        const e = EntityHelper.FindByClassStrict(CLASSNAME, r);
        return new FuncButton(e.raw);
    }

    public static override FindAll(r: RegExp | string): Array<FuncButton> {
        const es = EntityHelper.FindAllByClass(CLASSNAME, r);
        return es.map(e => new FuncButton(e.raw));
    }

    // Input IO

    Enable(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Enable", ...opts });
    }

    Disable(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Disable", ...opts });
    }

    Lock(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Lock", ...opts });
    }

    Unlock(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Unlock", ...opts });
    }

    Press(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Press", ...opts });
    }

    PressIn(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "PressIn", ...opts });
    }

    PressOut(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "PressOut", ...opts });
    }

    // Output IO

    OnPressed(callback: ConnectOutputCallback): FuncButton {
        return this.On("OnPressed", callback) as FuncButton;
    }

    OnUseLocked(callback: ConnectOutputCallback): FuncButton {
        return this.On("OnUseLocked", callback) as FuncButton;
    }

    OnDamaged(callback: ConnectOutputCallback): FuncButton {
        return this.On("OnDamaged", callback) as FuncButton;
    }

    OnIn(callback: ConnectOutputCallback): FuncButton {
        return this.On("OnIn", callback) as FuncButton;
    }

    OnOut(callback: ConnectOutputCallback): FuncButton {
        return this.On("OnOut", callback) as FuncButton;
    }

    OnTouching(callback: ConnectOutputCallback): FuncButton {
        return this.On("OnTouching", callback) as FuncButton;
    }
}
