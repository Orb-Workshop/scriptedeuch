/**
   Serves as an adapter over entities. Meant to be extended into base entities.
 */

import { Instance as CSS } from "cs_script/point_script";
import type {
    CSDamageTypes,
    CSWeaponBase,
    CSMoveType,
    EntFireOptions,
    Entity,
} from "cs_script/point_script";
import * as Base from "../base";
import * as SEMath from "../math";

interface ConnectOutputEvent {
    input?: any;
    caller?: Entity;
    activator?: Entity;
}
export type ConnectOutputCallback = (event: ConnectOutputEvent) => void;
export type MaybeEntity = Entity | undefined | null;

interface ConnectionData {
    callback: ConnectOutputCallback;
    id: number;
}

interface MoveValues {
    position?: SEMath.Vector3;
    angles?: SEMath.QAngle;
    velocity?: SEMath.Vector3;
    angularVelocity?: SEMath.Vector3;
}

interface TeleportValues {
    position?: SEMath.Vector3;
    rotation?: SEMath.QAngle;
    angles?: SEMath.QAngle;
    velocity?: SEMath.Vector3;
    angularVelocity?: SEMath.Vector3;
}

interface TakeDamageValues {
    damage: number;
    inflictor?: Entity | null;
    attacker?: Entity | null;
    weapon?: CSWeaponBase | null;
    damageType?: CSDamageTypes;
    damageFlags?: any;
    hitGroup?: any;
}


export default class EntityHelper {
    private connection_ids: Map<string, ConnectionData> = new Map();
    private entity: Entity;
    constructor(entity: Entity | EntityHelper) {
        this.entity = entity instanceof EntityHelper ? entity.raw : entity;
    }

    public static FindByClassStrict(classname: string, r: RegExp | string): EntityHelper {
        const e = Base.Asset.FindByClass(classname, r);
        if (!e) throw new Error(`Failed to find '${classname}' with search pattern '${r.toString()}'`);
        return new EntityHelper(e);
    }

    public static FindByClass(classname: string, r: RegExp | string, error = false): EntityHelper | null {
        const e = Base.Asset.FindByClass(classname, r);
        if (!e && error)
            throw new Error(`Failed to find '${classname}' with search pattern '${r.toString()}'`);
        else if (!e && !error) return null;
        return new EntityHelper(e as Entity);
    }

    public static FindAllByClass(classname: string, r: RegExp | string): Array<EntityHelper> {
        const es = Base.Asset.FindAllByClass(classname, r) ?? [];
        return es.map(e => new EntityHelper(e));
    }

    public get raw(): Entity { return this.entity }

    public FireIO(opts: EntFireOptions): void {
        CSS.EntFireAtTarget({ ...opts, target: this.raw });
    }

    public FireUser1(value?: any): void {
        this.FireIO({ input: "FireUser1", value });
    }

    public FireUser2(value?: any): void {
        this.FireIO({ input: "FireUser2", value });
    }

    public FireUser3(value?: any): void {
        this.FireIO({ input: "FireUser3", value });
    }

    public FireUser4(value?: any): void {
        this.FireIO({ input: "FireUser4", value });
    }

    /** Represents EventListening of IO entities with `this.ConnectOutput`
        TODO: Use Global Events to 'latch onto' the callbacks this method represents.
     */
    public ConnectOutput(event_name: string, callback: ConnectOutputCallback): void {
        const old = this.connection_ids.get(event_name);
        if (old) CSS.DisconnectOutput(old.id);
        const id = CSS.ConnectOutput(this.raw, event_name, callback);
        this.connection_ids.set(event_name, { id, callback });
    }

    public On(event_name: string, callback: ConnectOutputCallback): EntityHelper {
        this.ConnectOutput(event_name, callback);
        return this;
    }

    //
    // Entity Method Adapter
    // @see: https://www.source2.wiki/Scripting/Counter-Strike%202/cs_script/functionList?game=any#entity
    //

    public IsValid(): boolean {
        return this.raw.IsValid();
    }

    public GetAbsOrigin(): SEMath.Vector3 {
        return SEMath.Vector3.From(this.raw.GetAbsOrigin());
    }

    public GetLocalOrigin(): SEMath.Vector3 {
        return SEMath.Vector3.From(this.raw.GetLocalOrigin());
    }

    public GetAbsAngles(): SEMath.QAngle {
        return SEMath.QAngle.From(this.raw.GetAbsAngles());
    }

    public GetLocalAngles(): SEMath.QAngle {
        return SEMath.QAngle.From(this.raw.GetLocalAngles());
    }

    public GetAbsVelocity(): SEMath.Vector3 {
        return SEMath.Vector3.From(this.raw.GetAbsVelocity());
    }

    public GetLocalVelocity(): SEMath.Vector3 {
        return SEMath.Vector3.From(this.raw.GetLocalVelocity());
    }

    public GetAbsAngularVelocity(): SEMath.Vector3 {
        return SEMath.Vector3.From(this.raw.GetAbsAngularVelocity());
    }

    public GetLocalAngularVelocity(): SEMath.Vector3 {
        return SEMath.Vector3.From(this.raw.GetLocalAngularVelocity());
    }

    public GetEyeAngles(): SEMath.QAngle {
        return SEMath.QAngle.From(this.raw.GetEyeAngles());
    }

    public GetEyePosition(): SEMath.Vector3 {
        return SEMath.Vector3.From(this.raw.GetEyePosition());
    }

    public Teleport({ position, rotation, velocity, angularVelocity, ...opts }: TeleportValues): void {
        this.raw.Teleport({ position, rotation, velocity, angularVelocity, ...opts });
    }

    public Move(newValues: MoveValues): void {
        this.raw.Move(newValues);
    }

    public GetMoveType(): CSMoveType {
        return this.raw.GetMoveType();
    }

    public SetMoveType(moveType: CSMoveType): void {
        this.raw.SetMoveType(moveType);
    }

    public GetClassName(): string {
        return this.raw.GetClassName();
    }

    public GetEntityName(): string {
        return this.raw.GetEntityName();
    }

    public SetEntityName(s: string): void {
        this.raw.SetEntityName(s);
    }

    public GetOwner(): Entity | null {
        return this.raw.GetOwner();
    }

    public SetOwner(e: Entity | null): void {
        this.raw.SetOwner(e);
    }

    public GetParent(): Entity | null {
        return this.raw.GetParent();
    }

    public SetParent(e: Entity | null): void {
        this.raw.SetParent(e);
    }

    public GetTeamNumber(): number {
        return this.raw.GetTeamNumber();
    }

    public GetHealth(): number {
        return this.raw.GetHealth();
    }

    public SetHealth(hp: number): void {
        if (hp <= 0) {
            CSS.Msg("ERROR: provided health is less than or equal to zero.");
            return;
        }
        this.raw.SetHealth(hp);
    }

    public GetMaxHealth(): number {
        return this.raw.GetMaxHealth();
    }

    public SetMaxHealth(hp: number): void {
        if (hp <= 0) {
            CSS.Msg("ERROR: provided max health is less than or equal to zero.");
            return;
        }
        this.raw.SetMaxHealth(hp);
    }

    public IsAlive(): boolean {
        return this.raw.IsAlive();
    }

    public IsWorld(): boolean {
        return this.raw.IsWorld();
    }

    public GetGroundEntity(): Entity | null {
        return this.raw.GetGroundEntity();
    }

    public TakeDamage({ damage, inflictor, attacker, weapon, ...opts }: TakeDamageValues): number {
        return this.raw.TakeDamage({ damage, inflictor, attacker, weapon, ...opts });
    }

    public Kill(): void {
        this.raw.Kill();
    }

    public KillHierarchy(): void {
        this.FireIO({ input: "KillHierarchy" });
    }

    public KillAll(): void {
        this.KillHierarchy();
    }

    public Remove(): void {
        this.raw.Remove();
    }

    public GetEntityHandle(): number {
        return this.raw.GetEntityHandle();
    }

    public IsCrouched(): boolean {
        return this.raw.IsCrouched();
    }

    public WasInputJustPressed(input: any): boolean {
        return this.raw.WasInputJustPressed(input);
    }

    public ForceSpawn(...args: any[]): Entity[] {
        return this.raw.ForceSpawn(...args);
    }
}
