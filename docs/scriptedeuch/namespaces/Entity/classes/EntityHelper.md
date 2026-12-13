[scriptedeuch](../../../../README.md) / [Entity](../README.md) / EntityHelper

# EntityHelper

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extended by

- [`BaseModelEntity`](BaseModelEntity.md)
- [`CustomHudLayout`](CustomHudLayout.md)
- [`EnvironmentFade`](EnvironmentFade.md)
- [`EnvironmentHudHint`](EnvironmentHudHint.md)
- [`EnvironmentParticleGlow`](EnvironmentParticleGlow.md)
- [`EnvironmentShake`](EnvironmentShake.md)
- [`GameMoney`](GameMoney.md)
- [`InfoMapParameters`](InfoMapParameters.md)
- [`InfoParticleSystem`](InfoParticleSystem.md)
- [`InfoParticleTarget`](InfoParticleTarget.md)
- [`InfoTarget`](InfoTarget.md)
- [`InfoTeleportDestination`](InfoTeleportDestination.md)
- [`LogicCase`](LogicCase.md)
- [`LogicRelay`](LogicRelay.md)
- [`MathCounter`](MathCounter.md)
- [`PointSoundEvent`](PointSoundEvent.md)
- [`PointTemplate`](PointTemplate.md)
- [`TriggerMultiple`](TriggerMultiple.md)
- [`TriggerTeleport`](TriggerTeleport.md)
- [`MoveableSoundEvent`](MoveableSoundEvent.md)

## Constructors

### Constructor

> **new EntityHelper**(`entity`): `EntityHelper`

#### Parameters

##### entity

`Entity` | `EntityHelper`

#### Returns

`EntityHelper`

## Accessors

### raw

#### Get Signature

> **get** **raw**(): `Entity`

##### Returns

`Entity`

## Methods

### FindByClassStrict()

> `static` **FindByClassStrict**(`classname`, `r`): `EntityHelper`

#### Parameters

##### classname

`string`

##### r

`string` | `RegExp`

#### Returns

`EntityHelper`

***

### FindByClass()

> `static` **FindByClass**(`classname`, `r`, `error?`): `EntityHelper` \| `null`

#### Parameters

##### classname

`string`

##### r

`string` | `RegExp`

##### error?

`boolean` = `false`

#### Returns

`EntityHelper` \| `null`

***

### FindAllByClass()

> `static` **FindAllByClass**(`classname`, `r`): `EntityHelper`[]

#### Parameters

##### classname

`string`

##### r

`string` | `RegExp`

#### Returns

`EntityHelper`[]

***

### FireIO()

> **FireIO**(`opts`): `void`

#### Parameters

##### opts

`EntFireOptions`

#### Returns

`void`

***

### FireUser1()

> **FireUser1**(`value?`): `void`

#### Parameters

##### value?

`any`

#### Returns

`void`

***

### FireUser2()

> **FireUser2**(`value?`): `void`

#### Parameters

##### value?

`any`

#### Returns

`void`

***

### FireUser3()

> **FireUser3**(`value?`): `void`

#### Parameters

##### value?

`any`

#### Returns

`void`

***

### FireUser4()

> **FireUser4**(`value?`): `void`

#### Parameters

##### value?

`any`

#### Returns

`void`

***

### ConnectOutput()

> **ConnectOutput**(`event_name`, `callback`): `void`

Represents EventListening of IO entities with `this.ConnectOutput`
TODO: Use Global Events to 'latch onto' the callbacks this method represents.

#### Parameters

##### event\_name

`string`

##### callback

`ConnectOutputCallback`

#### Returns

`void`

***

### On()

> **On**(`event_name`, `callback`): `EntityHelper`

#### Parameters

##### event\_name

`string`

##### callback

`ConnectOutputCallback`

#### Returns

`EntityHelper`

***

### IsValid()

> **IsValid**(): `boolean`

#### Returns

`boolean`

***

### GetAbsOrigin()

> **GetAbsOrigin**(): [`Vector3`](../../Math/classes/Vector3.md)

#### Returns

[`Vector3`](../../Math/classes/Vector3.md)

***

### GetLocalOrigin()

> **GetLocalOrigin**(): [`Vector3`](../../Math/classes/Vector3.md)

#### Returns

[`Vector3`](../../Math/classes/Vector3.md)

***

### GetAbsAngles()

> **GetAbsAngles**(): [`QAngle`](../../Math/classes/QAngle.md)

#### Returns

[`QAngle`](../../Math/classes/QAngle.md)

***

### GetLocalAngles()

> **GetLocalAngles**(): [`QAngle`](../../Math/classes/QAngle.md)

#### Returns

[`QAngle`](../../Math/classes/QAngle.md)

***

### GetAbsVelocity()

> **GetAbsVelocity**(): [`Vector3`](../../Math/classes/Vector3.md)

#### Returns

[`Vector3`](../../Math/classes/Vector3.md)

***

### GetLocalVelocity()

> **GetLocalVelocity**(): [`Vector3`](../../Math/classes/Vector3.md)

#### Returns

[`Vector3`](../../Math/classes/Vector3.md)

***

### GetAbsAngularVelocity()

> **GetAbsAngularVelocity**(): [`Vector3`](../../Math/classes/Vector3.md)

#### Returns

[`Vector3`](../../Math/classes/Vector3.md)

***

### GetLocalAngularVelocity()

> **GetLocalAngularVelocity**(): [`Vector3`](../../Math/classes/Vector3.md)

#### Returns

[`Vector3`](../../Math/classes/Vector3.md)

***

### GetEyeAngles()

> **GetEyeAngles**(): [`QAngle`](../../Math/classes/QAngle.md)

#### Returns

[`QAngle`](../../Math/classes/QAngle.md)

***

### GetEyePosition()

> **GetEyePosition**(): [`Vector3`](../../Math/classes/Vector3.md)

#### Returns

[`Vector3`](../../Math/classes/Vector3.md)

***

### Teleport()

> **Teleport**(`__namedParameters`): `void`

#### Parameters

##### \_\_namedParameters

`TeleportValues`

#### Returns

`void`

***

### Move()

> **Move**(`newValues`): `void`

#### Parameters

##### newValues

`MoveValues`

#### Returns

`void`

***

### GetMoveType()

> **GetMoveType**(): `CSMoveType`

#### Returns

`CSMoveType`

***

### SetMoveType()

> **SetMoveType**(`moveType`): `void`

#### Parameters

##### moveType

`CSMoveType`

#### Returns

`void`

***

### GetClassName()

> **GetClassName**(): `string`

#### Returns

`string`

***

### GetEntityName()

> **GetEntityName**(): `string`

#### Returns

`string`

***

### SetEntityName()

> **SetEntityName**(`s`): `void`

#### Parameters

##### s

`string`

#### Returns

`void`

***

### GetOwner()

> **GetOwner**(): `Entity` \| `null`

#### Returns

`Entity` \| `null`

***

### SetOwner()

> **SetOwner**(`e`): `void`

#### Parameters

##### e

`Entity` | `null`

#### Returns

`void`

***

### GetParent()

> **GetParent**(): `Entity` \| `null`

#### Returns

`Entity` \| `null`

***

### SetParent()

> **SetParent**(`e`): `void`

#### Parameters

##### e

`Entity` | `null`

#### Returns

`void`

***

### GetTeamNumber()

> **GetTeamNumber**(): `number`

#### Returns

`number`

***

### GetHealth()

> **GetHealth**(): `number`

#### Returns

`number`

***

### SetHealth()

> **SetHealth**(`hp`): `void`

#### Parameters

##### hp

`number`

#### Returns

`void`

***

### GetMaxHealth()

> **GetMaxHealth**(): `number`

#### Returns

`number`

***

### SetMaxHealth()

> **SetMaxHealth**(`hp`): `void`

#### Parameters

##### hp

`number`

#### Returns

`void`

***

### IsAlive()

> **IsAlive**(): `boolean`

#### Returns

`boolean`

***

### IsWorld()

> **IsWorld**(): `boolean`

#### Returns

`boolean`

***

### GetGroundEntity()

> **GetGroundEntity**(): `Entity` \| `null`

#### Returns

`Entity` \| `null`

***

### TakeDamage()

> **TakeDamage**(`__namedParameters`): `number`

#### Parameters

##### \_\_namedParameters

`TakeDamageValues`

#### Returns

`number`

***

### Kill()

> **Kill**(): `void`

#### Returns

`void`

***

### KillHierarchy()

> **KillHierarchy**(): `void`

#### Returns

`void`

***

### KillAll()

> **KillAll**(): `void`

#### Returns

`void`

***

### Remove()

> **Remove**(): `void`

#### Returns

`void`

***

### GetEntityHandle()

> **GetEntityHandle**(): `number`

#### Returns

`number`

***

### IsCrouched()

> **IsCrouched**(): `boolean`

#### Returns

`boolean`

***

### WasInputJustPressed()

> **WasInputJustPressed**(`input`): `boolean`

#### Parameters

##### input

`any`

#### Returns

`boolean`

***

### ForceSpawn()

> **ForceSpawn**(...`args`): `Entity`[]

#### Parameters

##### args

...`any`[]

#### Returns

`Entity`[]
