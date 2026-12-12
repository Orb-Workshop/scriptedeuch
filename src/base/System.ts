/**
  Fundamental Abstract System class that all CSS Systems should
  inherit.
*/
import { Instance as CSS } from "cs_script/point_script";
import type {
    BeforePlayerDamageEvent,
    BeforePlayerDamageModify,
    ModifyPlayerDamageEvent,
    ModfiyPlayerDamageResult,
    Vector as VectorType,
    CSWeaponBase,
    Entity,
    CSWeaponAttackType,
    PlayerDamageEvent,
    CSRoundEndReason,
    BombDefuseEvent,
    CustomHudLayout,
    CSPlayerPawn,
    CSPlayerController,
    CSHostage,
} from "cs_script/point_script";

/**
   Mountable System Abstraction.
 */
export default abstract class System {
    private system_enabled: boolean = true;
    private system_last_think_time: number = 0;
    private system_think_interval: number = 1/128.; // Immediate (Pegged to 64 Tick)

    // System Methods
    EnableSystem() { this.system_enabled = true }
    DisableSystem() { this.system_enabled = false }
    IsSystemEnabled(): boolean { return this.system_enabled }
    SetTickInterval(i: number) { this.system_think_interval = i; }
    SetTick(i: number) { this.SetTickInterval(1/i) }
    GetDelta(): number { return CSS.GetGameTime() - this.system_last_think_time; }

    MaybeThink(): void {
        let current_game_time = CSS.GetGameTime();
        if (current_game_time - this.system_last_think_time >= this.system_think_interval) {
            this.Think();
            this.system_last_think_time = CSS.GetGameTime();
        }
    }

    //
    // Overrideable Methods in Event Cycle
    //
    /**
       Replacement for `Instance.SetThink()` when used with `Base.Mount`.
       @overload
     */
    Think(): void { } // Override for CSS.SetThink

    // CSS Instance Methods
    // https://developer.valvesoftware.com/wiki/Counter-Strike_2_Workshop_Tools/Scripting_API#Instance
    // TODO: do appropriate typechecking.

    /**
        Instance.OnActivate()
        @overload
     */
    OnActivate(): void { }

    /**
        Instance.OnPlayerConnect
        @overload
    */
    OnPlayerConnect(_event: { player: CSPlayerController }): void { }

    /**
        Instance.OnPlayerActivate
        @overload
    */
    OnPlayerActivate(_event: { player: CSPlayerController }): void { }

    /**
        Instance.OnPlayerDisconnect
        @overload
    */
    OnPlayerDisconnect(_event: { playerSlot: number }): void { }

    /**
        Instance.OnPlayerReset
        @overload
    */
    OnPlayerReset(_event: { player: CSPlayerPawn }): void { }

    /**
        Instance.OnPlayerTeamChanged
        @overload
    */
    OnPlayerTeamChanged(_event: { player: CSPlayerPawn, oldTeam: number }): void { }

    /**
        Instance.OnRoundStart
        @overload
    */
    OnRoundStart(): void { }

    /**
        Instance.OnRoundEnd
        @overload
    */
    OnRoundEnd(_event: { winningTeam: number, reason: CSRoundEndReason }): void { }

    /**
        Instance.OnBeginRoundRestart
        @overload
    */
    OnBeginRoundRestart(): void { }

    /**
        Instance.OnBombPlantStart()
        @overload
     */
    OnBombPlantStart(_event: { planter: CSPlayerPawn }): void { }

    /**
       Instance.OnBombPlantAbort()
       @overload
    */
    OnBombPlantAbort(_event: { planter: CSPlayerPawn }): void { }

    /**
        Instance.OnBombPlant()
        @overload
     */
    OnBombPlant(_event: { plantedC4: Entity, planter: CSPlayerPawn }): void { }

    /**
        Instance.OnBombDefuseStart()
        @overload
     */
    OnBombDefuseStart(_event: { plantedC4: Entity }): void { }

    /**
        Instance.OnBombDefuseAbort()
        @overload
     */
    OnBombDefuseAbort(_event: { plantedC4: Entity }): void { }

    /**
        Instance.OnBombDefuse()
        @overload
     */
    OnBombDefuse(_event: BombDefuseEvent): void { }

    /**
       Instance.OnBombExplode()
       @overload
    */
    OnBombExplode(_event: { plantedC4: Entity }): void { }

    /**
       Instance.OnHostagePickUpStart
       @overload
    */
    OnHostagePickUpStart(_event: { hostage: CSHostage }): void { }

    /**
       Instance.OnHostagePickUpAbort
       @overload
    */
    OnHostagePickUpAbort(_event: { hostage: CSHostage, player: CSPlayerPawn }): void { }

    /**
       Instance.OnHostagePickUp
       @overload
    */
    OnHostagePickUp(_event: { hostage: CSHostage }): void { }

    /**
       Instance.OnHostageDrop
       @overload
    */
    OnHostageDrop(_event: { hostage: CSHostage, dropper: CSPlayerPawn }): void { }

    /**
       Instance.OnHostageRescue
       @overload
    */
    OnHostageRescue(_event: { hostage: CSHostage }): void { }

    /**
       Instance.OnHostageKill
       @overload
    */
    OnHostageKill(_event: { hostage: CSHostage, attacker?: CSPlayerPawn }): void { }

    /**
        Instance.OnBeforePlayerDamage()
        @overload
        @deprecated
     */
    OnBeforePlayerDamage(_event: BeforePlayerDamageEvent): BeforePlayerDamageModify | { abort: true } | void { }

    /**
       Instance.OnModifyPlayerDamage()
       @overload
     */
    OnModifyPlayerDamage(_event: ModifyPlayerDamageEvent): ModfiyPlayerDamageResult | void { }

    /**
        Instance.OnPlayerDamage
        @overload
    */
    OnPlayerDamage(_event: PlayerDamageEvent): void { }

    /**
       Instance.OnPlayerKill
       @overload
    */
    OnPlayerKill(_event: { player: CSPlayerPawn, inflictor?: Entity, attacker?: Entity, weapon?: CSWeaponBase }): void { }

    /**
        Instance.OnPlayerJump
        @overload
    */
    OnPlayerJump(_event: { player: CSPlayerPawn }): void { }

    /**
        Instance.OnPlayerLand
        @overload
    */
    OnPlayerLand(_event: { player: CSPlayerPawn }): void { }

    /**
        Instance.OnPlayerChat
        @overload
    */
    OnPlayerChat(_event: { player: CSPlayerController | undefined, text: string, team: number }): void { }

    /**
        Instance.OnPlayerPing
        @overload
    */
    OnPlayerPing(_event: { player: CSPlayerController, position: VectorType }): void { }

    /**
       Instance.OnGunReload
       @overload
    */
    OnGunReload(_event: { weapon: CSWeaponBase }): void { }

    /**
        Instance.OnGunFire()
        @overload
     */
    OnGunFire(_event: { weapon: CSWeaponBase }): void { }

    /**
        Instance.OnBulletImpact()
        @overload
     */
    OnBulletImpact(_event: { weapon: CSWeaponBase, position: VectorType }): void { }

    /**
       Instance.OnWeaponDrop
       @overload
    */
    OnWeaponDrop(_event: { weapon: CSWeaponBase, dropper: CSPlayerPawn }): void { }

    /**
       Instance.OnWeaponPickup
       @overload
    */
    OnWeaponPickup(_event: { weapon: CSWeaponBase }): void { }

    /**
        Instance.OnGrenadeThrow()
        @overload
     */
    OnGrenadeThrow(_event: { weapon: CSWeaponBase, projectile: Entity }): void { }

    /**
        Instance.OnGrenadeBounce()
        @overload
     */
    OnGrenadeBounce(_event: { projectile: Entity, bounces: number }): void { }

    /**
        Instance.OnKnifeAttack
        @overload
    */
    OnKnifeAttack(_event: { weapon: CSWeaponBase, attackType: CSWeaponAttackType }): void { }

    /**
        Instance.OnCustomHudClicked()
        @overload
     */
    OnCustomHudClicked(_event: { player: CSPlayerController, layout: CustomHudLayout, buttonId: string }): void { }

    /**
       Instance.OnReload({before})
       @overload
    */
    OnScriptReloadBefore<T = void>(): T { return undefined as T; }

    /**
       Instance.OnReload({after})
       @overload
    */
    OnScriptReloadAfter<T>(_memory: T): void { }

    /**
       Simpler Version of OnScriptReloadAfter
    */
    OnScriptReload(): void { }
}
