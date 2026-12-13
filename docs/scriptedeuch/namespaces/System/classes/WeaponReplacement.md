[scriptedeuch](../../../../README.md) / [System](../README.md) / WeaponReplacement

# WeaponReplacement

Mountable System Abstraction.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`System`](../../Base/classes/System.md)

## Constructors

### Constructor

> **new WeaponReplacement**(`__namedParameters`): `WeaponReplacementSystem`

#### Parameters

##### \_\_namedParameters

###### primary?

`Dict` = `{}`

###### secondary?

`Dict` = `{}`

###### melee?

`Dict` = `{}`

###### tick_rate?

`number` = `8.`

#### Returns

`WeaponReplacementSystem`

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

### ReplaceWeapons()

> **ReplaceWeapons**(`player_pawn`): `void`

#### Parameters

##### player\_pawn

`CSPlayerPawn`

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

***

### OnPlayerReset()

> **OnPlayerReset**(`event`): `void`

Instance.OnPlayerReset

#### Parameters

##### event

###### player

`CSPlayerPawn`

#### Returns

`void`

#### Overrides

[`System`](../../Base/classes/System.md).[`OnPlayerReset`](../../Base/classes/System.md#onplayerreset)
