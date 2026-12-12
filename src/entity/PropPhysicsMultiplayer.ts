/**
   Entity Adapter for 'prop_physics_multiplayer'
 */
import type { Entity, EntFireOptions } from "cs_script/point_script";
import * as Util from "../util";
import { default as EntityHelper } from "./EntityHelper";
import type { ConnectOutputCallback } from "./EntityHelper";
import FuncBreakable from "./FuncBreakable";

export const CLASSNAME = "prop_physics_multiplayer";
export default class PropPhysicsMultiplayer extends FuncBreakable {
    constructor(entity: Entity) {
        super(entity);
    }

    public static override From(e: Entity): PropPhysicsMultiplayer {
        if (!Util.CheckClass(e, CLASSNAME))
            throw new Error(`PropPhysicsMultiplayer - Classname Error: ${e?.GetClassName()}`);
        return new PropPhysicsMultiplayer(e);
    }

    public static override Find(r: RegExp | string): PropPhysicsMultiplayer {
        const e = EntityHelper.FindByClassStrict(CLASSNAME, r);
        return new PropPhysicsMultiplayer(e.raw);
    }

    public static override FindAll(r: RegExp | string): Array<PropPhysicsMultiplayer> {
        // Overload with each entity helper
        const es = EntityHelper.FindAllByClass(CLASSNAME, r);
        return es.map(e => new PropPhysicsMultiplayer(e.raw));
    }

    // IO Event Inputs

    public FollowEntity(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "FollowEntity", ...opts });
    }

    public Skin(value: number, opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Skin", value, ...opts });
    }

    public Sleep(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Sleep", ...opts });
    }

    public Wake(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "Wake", ...opts });
    }

    public EnableMotion(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "EnableMotion", ...opts });
    }

    public DisableMotion(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "DisableMotion", ...opts });
    }

    public EnableGravity(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "EnableGravity", ...opts });
    }

    public DisableGravity(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "DisableGravity", ...opts });
    }

    public EnableDamageForces(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "EnableDamageForces", ...opts });
    }

    public DisableDamageForces(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "DisableDamageForces", ...opts });
    }

    public EnableShadow(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "EnableShadow", ...opts });
    }

    public DisableShadow(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "DisableShadow", ...opts });
    }

    public SetBodyGroup(value: number, opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "SetBodyGroup", value, ...opts });
    }

    public physdamagescale(value: number, opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "physdamagescale", value, ...opts });
    }

    public SetRenderAttribute(value: string, opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "SetRenderAttribute", value, ...opts });
    }

    public ClearRenderAttribute(opts: Partial<EntFireOptions> = {}): void {
        this.FireIO({ input: "ClearRenderAttribute", ...opts });
    }

    // IO Event Outputs

    public OnMotionEnabled(callback: ConnectOutputCallback): PropPhysicsMultiplayer {
        return this.On("OnMotionEnabled", callback) as PropPhysicsMultiplayer;
    }

    public OnTakeDamage(callback: ConnectOutputCallback): PropPhysicsMultiplayer {
        return this.On("OnTakeDamage", callback) as PropPhysicsMultiplayer;
    }

    public OnAwakened(callback: ConnectOutputCallback): PropPhysicsMultiplayer {
        return this.On("OnAwakened", callback) as PropPhysicsMultiplayer;
    }

    public OnPlayerUse(callback: ConnectOutputCallback): PropPhysicsMultiplayer {
        return this.On("OnPlayerUse", callback) as PropPhysicsMultiplayer;
    }

    public OnOutOfWorld(callback: ConnectOutputCallback): PropPhysicsMultiplayer {
        return this.On("OnOutOfWorld", callback) as PropPhysicsMultiplayer;
    }

}
