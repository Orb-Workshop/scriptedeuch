[scriptedeuch](../../../../README.md) / [System](../README.md) / SoundEvent

# SoundEvent

Mountable System Abstraction.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`System`](../../Base/classes/System.md)

## Constructors

### Constructor

> **new SoundEvent**(`__namedParameters?`): `SoundEventSystem`

#### Parameters

##### \_\_namedParameters?

###### tick_rate?

`number` = `128.`

###### soundevent_timeout?

`number` = `5.`

###### debug?

`boolean` = `false`

#### Returns

`SoundEventSystem`

#### Overrides

[`System`](../../Base/classes/System.md).[`constructor`](../../Base/classes/System.md#constructor)

## Methods

### OnActivate()

> **OnActivate**(): `void`

Instance.OnActivate()

#### Returns

`void`

#### Overrides

[`System`](../../Base/classes/System.md).[`OnActivate`](../../Base/classes/System.md#onactivate)

***

### PlaySoundToPlayer()

> **PlaySoundToPlayer**(`player_pawn`, `soundevent_name`, `immediate?`): `void`

#### Parameters

##### player\_pawn

`CSPlayerPawn`

##### soundevent\_name

`string`

##### immediate?

`boolean` = `false`

#### Returns

`void`

***

### Think()

> **Think**(): `void`

Replacement for `Instance.SetThink()` when mounted with `Mount`.

#### Returns

`void`

#### Overrides

[`System`](../../Base/classes/System.md).[`Think`](../../Base/classes/System.md#think)
