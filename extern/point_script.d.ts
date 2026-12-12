/**
 * Type definitions for the CS2 `cs_script/point_script` module.
 *
 * The API is exposed as the `Instance` singleton, which is available to a
 * `point_script` entity. These declarations cover both the current
 * config-object style API (TraceLine, DebugSphere, EntFireAtTarget, ...) and
 * the legacy positional API still referenced by this project.
 */
declare module "cs_script/point_script"
{
    export const Instance: Domain;

    /**
     * The top level API provided to scripts attached to a point_script entity.
     * Access these functions by importing Instance from "cs_script/point_script".
     */
    class Domain {
        /** Log a message to the console. */
        Msg(message: any): void;

        // ---------------------------------------------------------------------
        // Debug overlay
        // ---------------------------------------------------------------------
        /** Print some text to the game window. */
        DebugScreenText(text: string, x: number, y: number, duration: number, color: Color): void;
        /** Draw a wire sphere in the world. */
        DebugSphere(center: Vector, radius: number, duration: number, color?: Color): void;
        DebugSphere(opts: { center: Vector; radius: number; duration?: number; color?: Color }): void;
        /** Draw a line in the world. */
        DebugLine(start: Vector, end: Vector, duration: number, color?: Color): void;
        DebugLine(opts: { start: Vector; end: Vector; duration?: number; color?: Color }): void;

        // ---------------------------------------------------------------------
        // Reload
        // ---------------------------------------------------------------------
        /** Called in Tools mode before the script is reloaded due to changes. A returned value will be passed to the OnReload callback. */
        OnBeforeReload(callback: () => any): void;
        /** Called in Tools mode after the script reloaded. */
        OnReload(callback: (memory: any) => void): void;
        /** Called in Tools mode before the script is reloaded due to changes. The returned value is passed to the `after` callback. */
        OnScriptReload<T = unknown>(callbacks: { before?: () => T; after?: (memory: T) => void }): void;

        // ---------------------------------------------------------------------
        // Think
        // ---------------------------------------------------------------------
        /** Called per-think */
        SetThink(callback: () => void): void;
        /** Set when the think callback should next be called */
        SetNextThink(time: number): void;

        // ---------------------------------------------------------------------
        // Entity IO
        // ---------------------------------------------------------------------
        /** Fire the input on all targets matching the specified name. */
        EntFireAtName(name: string, input: string, value?: EntIOValue, delay?: number): void;
        /** Fire the input on all targets matching the specified name. */
        EntFireAtName(opts: EntFireOptions): void;
        /** Fire the input on the specified target. */
        EntFireAtTarget(target: Entity | string, input: string, value?: EntIOValue, delay?: number): void;
        /** Fire the input on the specified target. */
        EntFireAtTarget(opts: EntFireOptions): void;
        /** Connect the output of an entity to a callback. The return value is a connection id that can be used in `DisconnectOutput` */
        ConnectOutput(target: Entity, output: string, callback: (...args: any[]) => any): number;
        /** Disconnect a connection previously returned by `ConnectOutput`. */
        DisconnectOutput(connectionId: number): void;

        // ---------------------------------------------------------------------
        // Entity lookup
        // ---------------------------------------------------------------------
        /** Find the first entity matching the specified name. */
        FindEntityByName(name: string): Entity | undefined;
        /** Find entities matching the specified name. */
        FindEntitiesByName(name: string): Entity[];
        /** Find the first entity of the specified class name. */
        FindEntityByClass(className: string): Entity | undefined;
        /** Find entities of the specified class name. */
        FindEntitiesByClass(className: "player"): CSPlayerPawn[];
        /** Find entities of the specified class name. */
        FindEntitiesByClass(className: string): Entity[];
        /** Find every entity in the world. */
        GetAllEntities(): Entity[];
        /** Get the player controller in the given slot. */
        GetPlayerController(slot: number): CSPlayerController | undefined;
        /** Get the player pawn in the given slot. */
        GetPlayerPawn(slot: number): CSPlayerPawn | undefined;

        // ---------------------------------------------------------------------
        // Tracing
        // ---------------------------------------------------------------------
        /** Trace along a line and detect collisions. */
        TraceLine(opts: TraceConfig): TraceResult;
        /** Trace along a line and detect collisions. */
        TraceLine(start: Vector, end: Vector, config?: TraceConfig): TraceResult;
        /** Trace along a sphere and detect collisions. */
        TraceSphere(opts: TraceConfig): TraceResult;
        /** Trace along a sphere and detect collisions. */
        TraceSphere(start: Vector, end: Vector, radius: number, config?: TraceConfig): TraceResult;
        /** Deprecated alias for TraceLine. */
        GetTraceHit(start: Vector, end: Vector, config?: TraceConfig): TraceResult;

        // ---------------------------------------------------------------------
        // Game state
        // ---------------------------------------------------------------------
        /** Get the game time in seconds. */
        GetGameTime(): number;
        /** Get if the game is currently in a warmup period. */
        IsWarmupPeriod(): boolean;
        /** Get if the game is currently in a freeze period. */
        IsFreezePeriod(): boolean;
        /** Get the current Game Type. */
        GetGameType(): number;
        /** Get the current Game Mode. */
        GetGameMode(): number;
        /** Get the name of the current map. */
        GetMapName(): string;
        /** Get the number of rounds played in the current game. */
        GetRoundsPlayed(): number;

        // ---------------------------------------------------------------------
        // Commands
        // ---------------------------------------------------------------------
        /** Issue the specified command to the specified client. */
        ClientCommand(slot: number, command: string): void;
        /** Issue a command. */
        ServerCommand(command: string): void;

        // ---------------------------------------------------------------------
        // Events
        // ---------------------------------------------------------------------
        /** Called when the point_script entity is activated */
        OnActivate(callback: () => void): void;
        /** Called when known game events are fired. */
        OnGameEvent<E extends keyof GameEventDefs>(eventName: E, callback: (args: GameEventDefs[E]) => void): void;
        /** Called when the input `RunScriptInput` is triggered with a matching value. */
        OnScriptInput(name: string, callback: (context: EntIOContext) => void): void;

        OnPlayerConnect(callback: (event: { player: CSPlayerController }) => void): void;
        OnPlayerActivate(callback: (event: { player: CSPlayerController }) => void): void;
        OnPlayerDisconnect(callback: (event: { playerSlot: number }) => void): void;
        OnPlayerReset(callback: (event: { player: CSPlayerPawn }) => void): void;
        OnPlayerTeamChanged(callback: (event: { player: CSPlayerPawn; oldTeam: number }) => void): void;
        OnPlayerSpawn(callback: (event: { player: CSPlayerPawn }) => void): void;

        OnRoundStart(callback: () => void): void;
        OnRoundEnd(callback: (event: { winningTeam: number; reason: CSRoundEndReason }) => void): void;
        OnBeginRoundRestart(callback: () => void): void;
        OnRoundRestart(callback: () => void): void;

        OnBombPlantStart(callback: (event: { planter: CSPlayerPawn }) => void): void;
        OnBombPlantAbort(callback: (event: { planter: CSPlayerPawn }) => void): void;
        OnBombPlant(callback: (event: BombPlantEvent) => void): void;
        OnBombDefuseStart(callback: (event: { plantedC4: CSPlantedC4 }) => void): void;
        OnBombDefuseAbort(callback: (event: { plantedC4: CSPlantedC4 }) => void): void;
        OnBombDefuse(callback: (event: BombDefuseEvent) => void): void;
        OnBombExplode(callback: (event: { plantedC4: CSPlantedC4 }) => void): void;

        OnHostagePickUpStart(callback: (event: { hostage: CSHostage }) => void): void;
        OnHostagePickUpAbort(callback: (event: { hostage: CSHostage; player: CSPlayerPawn }) => void): void;
        OnHostagePickUp(callback: (event: { hostage: CSHostage }) => void): void;
        OnHostageDrop(callback: (event: { hostage: CSHostage; dropper: CSPlayerPawn }) => void): void;
        OnHostageRescue(callback: (event: { hostage: CSHostage }) => void): void;
        OnHostageKill(callback: (event: { hostage: CSHostage; attacker?: CSPlayerPawn }) => void): void;

        /** @deprecated Use `OnModifyPlayerDamage`. */
        OnBeforePlayerDamage(callback: (event: ModifyPlayerDamageEvent) => ModifyPlayerDamageResult | void): void;
        OnModifyPlayerDamage(callback: (event: ModifyPlayerDamageEvent) => ModifyPlayerDamageResult | void): void;
        OnPlayerDamage(callback: (event: PlayerDamageEvent) => void): void;
        OnPlayerKill(callback: (event: {
            player: CSPlayerPawn;
            inflictor?: Entity;
            attacker: CSPlayerPawn;
            weapon: CSWeaponBase;
        }) => void): void;

        OnPlayerJump(callback: (event: { player: CSPlayerPawn }) => void): void;
        OnPlayerLand(callback: (event: { player: CSPlayerPawn }) => void): void;
        OnPlayerChat(callback: (event: { player?: CSPlayerController; text: string; team: number }) => void): void;
        OnPlayerPing(callback: (event: { player: CSPlayerController; position: Vector }) => void): void;

        OnGunReload(callback: (event: { weapon: CSWeaponBase }) => void): void;
        OnGunFire(callback: (event: { weapon: CSWeaponBase }) => void): void;
        OnBulletImpact(callback: (event: { weapon: CSWeaponBase; position: Vector; hitEntity?: Entity }) => void): void;
        OnWeaponDrop(callback: (event: { weapon: CSWeaponBase; dropper: CSPlayerPawn }) => void): void;
        OnWeaponPickup(callback: (event: { weapon: CSWeaponBase }) => void): void;
        OnGrenadeThrow(callback: (event: { weapon: CSWeaponBase; projectile: CSGrenadeProjectileBase }) => void): void;
        OnGrenadeBounce(callback: (event: GrenadeBounceEvent) => void): void;
        OnKnifeAttack(callback: (event: { weapon: CSWeaponBase; attackType: CSWeaponAttackType }) => void): void;
        OnCustomHudClicked(callback: (event: { player: CSPlayerController; layout: CustomHudLayout; buttonId: string }) => void): void;
    }

    // -------------------------------------------------------------------------
    // Math / primitive types
    // -------------------------------------------------------------------------

    export interface Vector { x: number; y: number; z: number }
    export interface QAngle { pitch: number; yaw: number; roll: number }
    export interface RotationVector { pitch: number; yaw: number; roll: number }
    export interface Quaternion { x: number; y: number; z: number; w: number }
    export interface Color { r: number; g: number; b: number; a?: number }

    export type EntIOValue = boolean | number | string | Vector | QAngle | Color | Entity | undefined;
    export interface EntIOContext { caller?: Entity; activator?: Entity }
    export interface EntFireOptions {
        target?: Entity | string;
        input: string;
        value?: EntIOValue;
        delay?: number;
        activator?: Entity;
        caller?: Entity;
    }

    export interface TraceConfig {
        start?: Vector;
        end?: Vector;
        /** Set to ignore collisions with an entity, typically the source of the trace. */
        ignoreEntity?: Entity | null;
        /** Legacy alias for `ignoreEntity`. */
        ignoreEnt?: Entity | null;
        /** Set to ignore all players. */
        ignorePlayers?: boolean;
        /** Set to ignore the world. */
        ignoreWorld?: boolean;
        /** Radius of the traced sphere. */
        radius?: number;
        /** Legacy alias for `radius`. */
        sphereRadius?: number;
        interacts?: TraceInteracts;
    }

    export interface TraceResult {
        fraction: number;
        start: Vector;
        end: Vector;
        position: Vector;
        normal: Vector;
        didHit: boolean;
        hitEntity: Entity | null;
        /** Legacy alias for `hitEntity`. */
        hitEnt?: Entity | null;
        hitGroup?: CSHitGroup;
        surfaceProperties?: { name: string } | null;
    }

    // -------------------------------------------------------------------------
    // Enums
    // -------------------------------------------------------------------------

    export enum TraceInteracts {
        SOLID = 0,
        WORLD = 1
    }

    export enum CSHitGroup {
        INVALID = -1,
        GENERIC = 0,
        HEAD = 1,
        CHEST = 2,
        STOMACH = 3,
        LEFTARM = 4,
        RIGHTARM = 5,
        LEFTLEG = 6,
        RIGHTLEG = 7,
        NECK = 8,
        GEAR = 10
    }

    export enum CSDamageFlags {
        NONE = 0,
        PREVENT_DEATH = 1,
        NO_ARMOR = 2,
        NO_BLOOD = 4,
        NO_DECAL = 8,
        NO_SPARK = 16,
        BLAST = 32,
        BULLET = 64,
        BUCKSHOT = 128,
        CLUB = 256,
        SLASH = 512,
        SHOCK = 1024,
        SONIC = 2048,
        ENERGYBEAM = 4096,
        NEVERGIB = 8192,
        SUPPRESS_EFFECTS = 16384
    }

    export enum CSDamageTypes {
        NONE = 0,
        CRUSH = 1,
        BULLET = 2,
        SLASH = 4,
        BURN = 8,
        FREEZE = 16,
        FALL = 32,
        BLAST = 64,
        SHOCK = 128,
        SONIC = 256,
        ENERGYBEAM = 512,
        DROWN = 1024,
        REMOVE_NO_KNOCKBACK = 2048,
        PREVENT_DEATH = 4096
    }

    export enum CSRoundEndReason {
        UNKNOWN = 0,
        TARGET_BOMBED = 1,
        CT_ESCAPED = 2,
        T_ESCAPED = 3,
        TARGET_SAVED = 4,
        BOMB_DEFUSED = 7,
        CT_WIN = 8,
        T_WIN = 9,
        DRAW = 10,
        HOSTAGES_RESCUED = 11,
        GAME_COMMENCING = 16
    }

    export enum CSWeaponAttackType {
        INVALID = 0,
        PRIMARY = 1,
        SECONDARY = 2
    }

    export enum CSWeaponType {
        KNIFE = 0,
        PISTOL = 1,
        SUBMACHINEGUN = 2,
        RIFLE = 3,
        SHOTGUN = 4,
        SNIPER_RIFLE = 5,
        MACHINEGUN = 6,
        C4 = 7,
        TASER = 8,
        GRENADE = 9,
        EQUIPMENT = 10,
        STACKABLEITEM = 11,
        UNKNOWN = 12
    }

    export enum CSGearSlot {
        INVALID = -1,
        RIFLE = 0,
        PISTOL = 1,
        KNIFE = 2,
        GRENADES = 3,
        C4 = 4
    }

    export enum CSMoveType {
        NONE = 0,
        OBSOLETE = 1,
        WALK = 2,
        STEP = 3,
        FLY = 4,
        FLY_GRAVITY = 5,
        VPHYSICS = 6,
        PUSH = 7,
        NOCLIP = 8,
        LADDER = 9,
        CUSTOM = 10
    }

    export enum CSInputs {
        INVALID = 0,
        ATTACK = 1,
        JUMP = 2,
        DUCK = 3,
        FORWARD = 4,
        BACK = 5,
        USE = 6,
        CANCEL = 7,
        LEFT = 8,
        RIGHT = 9,
        MOVELEFT = 10,
        MOVERIGHT = 11,
        ATTACK2 = 12,
        RUN = 13,
        RELOAD = 14,
        ALT1 = 15,
        ALT2 = 16,
        SCORE = 17,
        SPEED = 18,
        WALK = 19,
        ZOOM = 20,
        WEAPON1 = 21,
        WEAPON2 = 22,
        BULLRUSH = 23,
        INSPECT = 24
    }

    export enum CSGameType {
        UNKNOWN = -1,
        CLASSIC = 0,
        GUNGAME = 1,
        TRAINING = 2,
        CUSTOM = 3,
        COOPERATIVE = 4,
        SKIRMISH = 5,
        FREEFORALL = 6
    }

    // -------------------------------------------------------------------------
    // Entities
    // -------------------------------------------------------------------------

    export class Entity {
        IsValid(): boolean;
        IsAlive(): boolean;
        IsWorld(): boolean;
        Remove(): void;
        Kill(): void;

        GetClassName(): string;
        GetEntityName(): string;
        SetEntityName(name: string): void;
        GetEntityHandle(): number;

        GetAbsOrigin(): Vector;
        GetLocalOrigin(): Vector;
        SetAbsOrigin(origin: Vector): void;
        GetAbsAngles(): QAngle;
        GetLocalAngles(): QAngle;
        SetAbsAngles(angles: QAngle): void;
        GetAbsVelocity(): Vector;
        GetLocalVelocity(): Vector;
        SetAbsVelocity(velocity: Vector): void;
        GetAbsAngularVelocity(): Vector;
        GetLocalAngularVelocity(): Vector;
        GetEyeAngles(): QAngle;
        GetEyePosition(): Vector;

        /** Reposition the entity using the legacy positional form. */
        Teleport(position: Vector | null, angles?: QAngle | null, velocity?: Vector | null): void;
        /** Reposition the entity using the config-object form. */
        Teleport(opts: {
            position?: Vector;
            rotation?: QAngle;
            angles?: QAngle;
            velocity?: Vector;
            angularVelocity?: Vector;
        }): void;
        Move(opts: {
            position?: Vector;
            rotation?: QAngle;
            angles?: QAngle;
            velocity?: Vector;
            angularVelocity?: Vector;
        }): void;

        GetTeamNumber(): number;
        GetHealth(): number;
        SetHealth(health: number): void;
        GetMaxHealth(): number;
        SetMaxHealth(health: number): void;
        GetArmor(): number;
        SetArmor(value: number): void;

        GetOwner(): Entity;
        SetOwner(entity: Entity | null): void;
        GetParent(): Entity | null;
        SetParent(entity: Entity | null): void;
        GetGroundEntity(): Entity | null;

        GetMoveType(): CSMoveType;
        SetMoveType(moveType: CSMoveType): void;

        GetModelName(): string;
        SetModel(modelName: string): void;
        GetModelScale(): number;
        SetModelScale(scale: number): void;
        GetColor(): Color;
        SetColor(color: Color): void;
        Glow(color?: Color): void;
        Unglow(): void;
        IsGlowing(): boolean;

        IsCrouched(): boolean;
        WasInputJustPressed(input: CSInputs): boolean;

        TakeDamage(opts: {
            damage: number;
            inflictor?: Entity | null;
            attacker?: Entity | null;
            weapon?: CSWeaponBase | null;
            damageType?: CSDamageTypes;
            damageFlags?: CSDamageFlags;
            hitGroup?: CSHitGroup;
        }): number;

        ForceSpawn(...args: any[]): Entity[];

        SetHasClass(panelId: string, className: string, hasClass: boolean): void;
        SetHasClassForPlayer(playerSlot: number, panelId: string, className: string, hasClass: boolean): void;
        SetDialogVariableString(panelId: string, variableName: string, value: string): void;
        SetDialogVariableStringForPlayer(playerSlot: number, panelId: string, variableName: string, value: string): void;
        SetInputCaptureEnabled(playerSlot: number, enabled: boolean): void;
        IsInputCaptureEnabled(playerSlot: number): boolean;
    }

    export class BaseModelEntity extends Entity {
        SetModel(modelName: string): void;
        SetModelScale(scale: number): void;
        SetColor(color: Color): void;
        Glow(color?: Color): void;
        Unglow(): void;
    }

    export class CSWeaponBase extends BaseModelEntity {
        GetData(): CSWeaponData;
        GetOwner(): CSPlayerPawn;
        Remove(): void;
    }

    export class CSWeaponData {
        GetName(): string;
        GetType(): CSWeaponType;
        GetPrice(): number;
        GetMaxClip1(): number;
        GetMaxClip2(): number;
        GetDefaultClip1(): number;
        GetDefaultClip2(): number;
        GetWeaponType(): CSWeaponType;
        GetGearSlot(): CSGearSlot;
    }

    export class CSPlayerController extends Entity {
        GetPlayerSlot(): number;
        GetPlayerName(): string;
        GetPlayerPawn(): CSPlayerPawn | undefined;
        GetObserverPawn(): CSObserverPawn | undefined;
        GetScore(): number;
        AddScore(points: number): void;
        GetWeaponDataForLoadoutSlot(slot: number, team?: number): CSWeaponData | undefined;
        IsObserving(): boolean;
        IsBot(): boolean;
        JoinTeam(team: number): void;
    }

    export class CSObserverPawn extends BaseModelEntity {
        GetPlayerController(): CSPlayerController | undefined;
        GetObserverMode(): number;
        SetObserverMode(mode: number): void;
    }

    export class CSPlayerPawn extends BaseModelEntity {
        GetPlayerController(): CSPlayerController | undefined;
        FindWeapon(name: string): CSWeaponBase | undefined;
        FindWeaponBySlot(slot: CSGearSlot): CSWeaponBase | undefined;
        GetActiveWeapon(): CSWeaponBase | undefined;
        DestroyWeapon(target: CSWeaponBase | undefined): void;
        DestroyWeapons(): void;
        SwitchToWeapon(target: CSWeaponBase | undefined): void;
        GiveNamedItem(name: string, autoDeploy?: boolean): void;
    }

    export class CSHostage extends BaseModelEntity {
        GetPlayerController(): CSPlayerController | undefined;
    }

    export class CSPlantedC4 extends BaseModelEntity {
        GetBombTime(): number;
        IsBombActive(): boolean;
    }

    export class CSGrenadeProjectileBase extends BaseModelEntity {
        GetGrenadeType(): number;
    }

    export class PointTemplate extends Entity {
        ForceSpawn(origin?: Vector, rotation?: QAngle): Entity[];
    }

    export class CustomHudLayout extends Entity {
        SetHasClass(panelId: string, className: string, hasClass: boolean): void;
        SetHasClassForPlayer(playerSlot: number, panelId: string, className: string, hasClass: boolean): void;
        SetDialogVariableString(panelId: string, variableName: string, value: string): void;
        SetDialogVariableStringForPlayer(playerSlot: number, panelId: string, variableName: string, value: string): void;
        SetInputCaptureEnabled(playerSlot: number, enabled: boolean): void;
        IsInputCaptureEnabled(playerSlot: number): boolean;
    }

    // -------------------------------------------------------------------------
    // Event payloads
    // -------------------------------------------------------------------------

    export interface ModifyPlayerDamageEvent {
        player: CSPlayerPawn;
        attacker?: Entity;
        inflictor?: Entity;
        weapon?: CSWeaponBase;
        damage?: number;
        damageType?: CSDamageTypes;
        damageFlags?: CSDamageFlags;
        hitGroup?: CSHitGroup;
        abort?: boolean;
    }

    export type ModifyPlayerDamageResult = ModifyPlayerDamageEvent;
    /** Legacy misspelling kept for compatibility. */
    export type ModfiyPlayerDamageResult = ModifyPlayerDamageResult;

    export interface BeforePlayerDamageModify {
        abort?: boolean;
        damage?: number;
        damageType?: CSDamageTypes;
        damageFlags?: CSDamageFlags;
        hitGroup?: CSHitGroup;
    }

    export type BeforePlayerDamageEvent = ModifyPlayerDamageEvent;

    export interface PlayerDamageEvent {
        player: CSPlayerPawn;
        attacker?: Entity;
        inflictor?: Entity;
        weapon?: CSWeaponBase;
        damage?: number;
        damageType?: CSDamageTypes;
        damageFlags?: CSDamageFlags;
        hitGroup?: CSHitGroup;
    }

    export interface BombPlantEvent {
        plantedC4: CSPlantedC4;
        planter: CSPlayerPawn;
    }

    export interface BombDefuseEvent {
        plantedC4: CSPlantedC4;
        defuser?: CSPlayerPawn;
    }

    export interface GrenadeBounceEvent {
        projectile: CSGrenadeProjectileBase;
        bounces: number;
        position?: Vector;
    }

    export interface GameEventDefs {
        player_activate: { userid: number };
        player_connect: { userid: number; name: string; bot: boolean };
        player_disconnect: { userid: number; reason: number };
        player_death: { userid: number; attacker: number };
        round_start: { round_number: number };
        round_end: { winner: number };
        bomb_planted: { userid: number };
        bomb_defused: { userid: number };
    }
}