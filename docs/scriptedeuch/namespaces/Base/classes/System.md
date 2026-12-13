[scriptedeuch](../../../../README.md) / [Base](../README.md) / System

# System

Mountable System Abstraction.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extended by

- [`DeathmatchSpawner`](../../System/classes/DeathmatchSpawner.md)
- [`Dialog`](../../System/classes/Dialog.md)
- [`DoubleJump`](../../System/classes/DoubleJump.md)
- [`FreezeTime`](../../System/classes/FreezeTime.md)
- [`GameAnnouncer`](../../System/classes/GameAnnouncer.md)
- [`KnifeDash`](../../System/classes/KnifeDash.md)
- [`PlayerHealthRegeneration`](../../System/classes/PlayerHealthRegeneration.md)
- [`PlayerModelChanger`](../../System/classes/PlayerModelChanger.md)
- [`PlayerSliding`](../../System/classes/PlayerSliding.md)
- [`Scheduling`](../../System/classes/Scheduling.md)
- [`SoundEvent`](../../System/classes/SoundEvent.md)
- [`WeaponReplacement`](../../System/classes/WeaponReplacement.md)
- [`Controller`](../../Effect/classes/Controller.md)

## Constructors

### Constructor

> **new System**(): `System`

#### Returns

`System`

## Methods

### EnableSystem()

> **EnableSystem**(): `void`

#### Returns

`void`

***

### DisableSystem()

> **DisableSystem**(): `void`

#### Returns

`void`

***

### IsSystemEnabled()

> **IsSystemEnabled**(): `boolean`

#### Returns

`boolean`

***

### SetTickInterval()

> **SetTickInterval**(`i`): `void`

#### Parameters

##### i

`number`

#### Returns

`void`

***

### SetTick()

> **SetTick**(`i`): `void`

#### Parameters

##### i

`number`

#### Returns

`void`

***

### GetDelta()

> **GetDelta**(): `number`

#### Returns

`number`

***

### MaybeThink()

> **MaybeThink**(): `void`

#### Returns

`void`

***

### Think()

> **Think**(): `void`

Replacement for `Instance.SetThink()` when mounted with `Mount`.

#### Returns

`void`

***

### OnActivate()

> **OnActivate**(): `void`

Instance.OnActivate()

#### Returns

`void`

***

### OnPlayerConnect()

> **OnPlayerConnect**(`_event`): `void`

Instance.OnPlayerConnect

#### Parameters

##### \_event

###### player

`CSPlayerController`

#### Returns

`void`

***

### OnPlayerActivate()

> **OnPlayerActivate**(`_event`): `void`

Instance.OnPlayerActivate

#### Parameters

##### \_event

###### player

`CSPlayerController`

#### Returns

`void`

***

### OnPlayerDisconnect()

> **OnPlayerDisconnect**(`_event`): `void`

Instance.OnPlayerDisconnect

#### Parameters

##### \_event

###### playerSlot

`number`

#### Returns

`void`

***

### OnPlayerReset()

> **OnPlayerReset**(`_event`): `void`

Instance.OnPlayerReset

#### Parameters

##### \_event

###### player

`CSPlayerPawn`

#### Returns

`void`

***

### OnPlayerTeamChanged()

> **OnPlayerTeamChanged**(`_event`): `void`

Instance.OnPlayerTeamChanged

#### Parameters

##### \_event

###### player

`CSPlayerPawn`

###### oldTeam

`number`

#### Returns

`void`

***

### OnRoundStart()

> **OnRoundStart**(): `void`

Instance.OnRoundStart

#### Returns

`void`

***

### OnRoundEnd()

> **OnRoundEnd**(`_event`): `void`

Instance.OnRoundEnd

#### Parameters

##### \_event

###### winningTeam

`number`

###### reason

`CSRoundEndReason`

#### Returns

`void`

***

### OnBeginRoundRestart()

> **OnBeginRoundRestart**(): `void`

Instance.OnBeginRoundRestart

#### Returns

`void`

***

### OnBombPlantStart()

> **OnBombPlantStart**(`_event`): `void`

Instance.OnBombPlantStart()

#### Parameters

##### \_event

###### planter

`CSPlayerPawn`

#### Returns

`void`

***

### OnBombPlantAbort()

> **OnBombPlantAbort**(`_event`): `void`

Instance.OnBombPlantAbort()

#### Parameters

##### \_event

###### planter

`CSPlayerPawn`

#### Returns

`void`

***

### OnBombPlant()

> **OnBombPlant**(`_event`): `void`

Instance.OnBombPlant()

#### Parameters

##### \_event

###### plantedC4

`Entity`

###### planter

`CSPlayerPawn`

#### Returns

`void`

***

### OnBombDefuseStart()

> **OnBombDefuseStart**(`_event`): `void`

Instance.OnBombDefuseStart()

#### Parameters

##### \_event

###### plantedC4

`Entity`

#### Returns

`void`

***

### OnBombDefuseAbort()

> **OnBombDefuseAbort**(`_event`): `void`

Instance.OnBombDefuseAbort()

#### Parameters

##### \_event

###### plantedC4

`Entity`

#### Returns

`void`

***

### OnBombDefuse()

> **OnBombDefuse**(`_event`): `void`

Instance.OnBombDefuse()

#### Parameters

##### \_event

`BombDefuseEvent`

#### Returns

`void`

***

### OnBombExplode()

> **OnBombExplode**(`_event`): `void`

Instance.OnBombExplode()

#### Parameters

##### \_event

###### plantedC4

`Entity`

#### Returns

`void`

***

### OnHostagePickUpStart()

> **OnHostagePickUpStart**(`_event`): `void`

Instance.OnHostagePickUpStart

#### Parameters

##### \_event

###### hostage

`CSHostage`

#### Returns

`void`

***

### OnHostagePickUpAbort()

> **OnHostagePickUpAbort**(`_event`): `void`

Instance.OnHostagePickUpAbort

#### Parameters

##### \_event

###### hostage

`CSHostage`

###### player

`CSPlayerPawn`

#### Returns

`void`

***

### OnHostagePickUp()

> **OnHostagePickUp**(`_event`): `void`

Instance.OnHostagePickUp

#### Parameters

##### \_event

###### hostage

`CSHostage`

#### Returns

`void`

***

### OnHostageDrop()

> **OnHostageDrop**(`_event`): `void`

Instance.OnHostageDrop

#### Parameters

##### \_event

###### hostage

`CSHostage`

###### dropper

`CSPlayerPawn`

#### Returns

`void`

***

### OnHostageRescue()

> **OnHostageRescue**(`_event`): `void`

Instance.OnHostageRescue

#### Parameters

##### \_event

###### hostage

`CSHostage`

#### Returns

`void`

***

### OnHostageKill()

> **OnHostageKill**(`_event`): `void`

Instance.OnHostageKill

#### Parameters

##### \_event

###### hostage

`CSHostage`

###### attacker?

`CSPlayerPawn`

#### Returns

`void`

***

### ~~OnBeforePlayerDamage()~~

> **OnBeforePlayerDamage**(`_event`): `void` \| `BeforePlayerDamageModify` \| \{ `abort`: `true`; \}

Instance.OnBeforePlayerDamage()

#### Parameters

##### \_event

`ModifyPlayerDamageEvent`

#### Returns

`void` \| `BeforePlayerDamageModify` \| \{ `abort`: `true`; \}

#### Deprecated

***

### OnModifyPlayerDamage()

> **OnModifyPlayerDamage**(`_event`): `void` \| `ModifyPlayerDamageEvent`

Instance.OnModifyPlayerDamage()

#### Parameters

##### \_event

`ModifyPlayerDamageEvent`

#### Returns

`void` \| `ModifyPlayerDamageEvent`

***

### OnPlayerDamage()

> **OnPlayerDamage**(`_event`): `void`

Instance.OnPlayerDamage

#### Parameters

##### \_event

`PlayerDamageEvent`

#### Returns

`void`

***

### OnPlayerKill()

> **OnPlayerKill**(`_event`): `void`

Instance.OnPlayerKill

#### Parameters

##### \_event

###### player

`CSPlayerPawn`

###### inflictor?

`Entity`

###### attacker?

`Entity`

###### weapon?

`CSWeaponBase`

#### Returns

`void`

***

### OnPlayerJump()

> **OnPlayerJump**(`_event`): `void`

Instance.OnPlayerJump

#### Parameters

##### \_event

###### player

`CSPlayerPawn`

#### Returns

`void`

***

### OnPlayerLand()

> **OnPlayerLand**(`_event`): `void`

Instance.OnPlayerLand

#### Parameters

##### \_event

###### player

`CSPlayerPawn`

#### Returns

`void`

***

### OnPlayerChat()

> **OnPlayerChat**(`_event`): `void`

Instance.OnPlayerChat

#### Parameters

##### \_event

###### player

`CSPlayerController` \| `undefined`

###### text

`string`

###### team

`number`

#### Returns

`void`

***

### OnPlayerPing()

> **OnPlayerPing**(`_event`): `void`

Instance.OnPlayerPing

#### Parameters

##### \_event

###### player

`CSPlayerController`

###### position

`Vector`

#### Returns

`void`

***

### OnGunReload()

> **OnGunReload**(`_event`): `void`

Instance.OnGunReload

#### Parameters

##### \_event

###### weapon

`CSWeaponBase`

#### Returns

`void`

***

### OnGunFire()

> **OnGunFire**(`_event`): `void`

Instance.OnGunFire()

#### Parameters

##### \_event

###### weapon

`CSWeaponBase`

#### Returns

`void`

***

### OnBulletImpact()

> **OnBulletImpact**(`_event`): `void`

Instance.OnBulletImpact()

#### Parameters

##### \_event

###### weapon

`CSWeaponBase`

###### position

`Vector`

#### Returns

`void`

***

### OnWeaponDrop()

> **OnWeaponDrop**(`_event`): `void`

Instance.OnWeaponDrop

#### Parameters

##### \_event

###### weapon

`CSWeaponBase`

###### dropper

`CSPlayerPawn`

#### Returns

`void`

***

### OnWeaponPickup()

> **OnWeaponPickup**(`_event`): `void`

Instance.OnWeaponPickup

#### Parameters

##### \_event

###### weapon

`CSWeaponBase`

#### Returns

`void`

***

### OnGrenadeThrow()

> **OnGrenadeThrow**(`_event`): `void`

Instance.OnGrenadeThrow()

#### Parameters

##### \_event

###### weapon

`CSWeaponBase`

###### projectile

`Entity`

#### Returns

`void`

***

### OnGrenadeBounce()

> **OnGrenadeBounce**(`_event`): `void`

Instance.OnGrenadeBounce()

#### Parameters

##### \_event

###### projectile

`Entity`

###### bounces

`number`

#### Returns

`void`

***

### OnKnifeAttack()

> **OnKnifeAttack**(`_event`): `void`

Instance.OnKnifeAttack

#### Parameters

##### \_event

###### weapon

`CSWeaponBase`

###### attackType

`CSWeaponAttackType`

#### Returns

`void`

***

### OnCustomHudClicked()

> **OnCustomHudClicked**(`_event`): `void`

Instance.OnCustomHudClicked()

#### Parameters

##### \_event

###### player

`CSPlayerController`

###### layout

`CustomHudLayout`

###### buttonId

`string`

#### Returns

`void`

***

### OnScriptReloadBefore()

> **OnScriptReloadBefore**\<`T`\>(): `T`

Instance.OnReload({before})

#### Type Parameters

##### T

`T` = `void`

#### Returns

`T`

***

### OnScriptReloadAfter()

> **OnScriptReloadAfter**\<`T`\>(`_memory`): `void`

Instance.OnReload({after})

#### Type Parameters

##### T

`T`

#### Parameters

##### \_memory

`T`

#### Returns

`void`

***

### OnScriptReload()

> **OnScriptReload**(): `void`

Simpler Version of OnScriptReloadAfter

#### Returns

`void`
