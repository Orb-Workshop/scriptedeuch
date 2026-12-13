[scriptedeuch](../../../../README.md) / [System](../README.md) / PlayerHealthRegeneration

# PlayerHealthRegeneration

Mountable System Abstraction.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`System`](../../Base/classes/System.md)

## Constructors

### Constructor

> **new PlayerHealthRegeneration**(`__namedParameters?`): `PlayerHealthRegenerationSystem`

#### Parameters

##### \_\_namedParameters?

###### regeneration_rate?

`number` = `10.0`

###### regeneration_delay?

`number` = `5.0`

###### max_health_recovery?

`number` = `100.0`

###### tick_rate?

`number` = `128.`

#### Returns

`PlayerHealthRegenerationSystem`

#### Overrides

[`System`](../../Base/classes/System.md).[`constructor`](../../Base/classes/System.md#constructor)

## Methods

### Think()

> **Think**(): `void`

Replacement for `Instance.SetThink()` when mounted with `Mount`.

#### Returns

`void`

#### Overrides

[`System`](../../Base/classes/System.md).[`Think`](../../Base/classes/System.md#think)

***

### \_resetPlayer()

> **\_resetPlayer**(`player_pawn`, `afflicted_damage?`): `void`

#### Parameters

##### player\_pawn

`CSPlayerPawn`

##### afflicted\_damage?

`number` = `0`

#### Returns

`void`

***

### \_checkPlayer()

> **\_checkPlayer**(`player_pawn`): `boolean`

#### Parameters

##### player\_pawn

`CSPlayerPawn`

#### Returns

`boolean`

***

### \_getPlayer()

> **\_getPlayer**(`player_pawn`): `any`

#### Parameters

##### player\_pawn

`CSPlayerPawn`

#### Returns

`any`

***

### ~~OnBeforePlayerDamage()~~

> **OnBeforePlayerDamage**(`event`): `any`

Instance.OnBeforePlayerDamage()

#### Parameters

##### event

###### damage?

`number`

###### player

`CSPlayerPawn`

#### Returns

`any`

#### Deprecated

#### Overrides

[`System`](../../Base/classes/System.md).[`OnBeforePlayerDamage`](../../Base/classes/System.md#onbeforeplayerdamage)

***

### OnActivate()

> **OnActivate**(): `void`

Instance.OnActivate()

#### Returns

`void`

#### Overrides

[`System`](../../Base/classes/System.md).[`OnActivate`](../../Base/classes/System.md#onactivate)

***

### cleanup()

> **cleanup**(): `void`

#### Returns

`void`
