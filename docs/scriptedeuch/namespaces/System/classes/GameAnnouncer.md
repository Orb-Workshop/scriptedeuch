[scriptedeuch](../../../../README.md) / [System](../README.md) / GameAnnouncer

# GameAnnouncer

Mountable System Abstraction.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`System`](../../Base/classes/System.md)

## Constructors

### Constructor

> **new GameAnnouncer**(`__namedParameters?`): `GameAnnouncer`

#### Parameters

##### \_\_namedParameters?

###### callback?

`Function`

###### kill_award_interval?

`number` = `5.0`

#### Returns

`GameAnnouncer`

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

### \_resetPlayer()

> **\_resetPlayer**(`player_pawn`): `void`

#### Parameters

##### player\_pawn

`CSPlayerPawn`

#### Returns

`void`

***

### \_checkPlayer()

> **\_checkPlayer**(`player_pawn`): `string` \| `null`

#### Parameters

##### player\_pawn

`CSPlayerPawn`

#### Returns

`string` \| `null`

***

### \_getPlayer()

> **\_getPlayer**(`player_pawn`): `any`

#### Parameters

##### player\_pawn

`CSPlayerPawn`

#### Returns

`any`

***

### \_hasKillingSpree()

> **\_hasKillingSpree**(`player_pawn`): `boolean`

#### Parameters

##### player\_pawn

`CSPlayerPawn`

#### Returns

`boolean`

***

### \_areTeammates()

> **\_areTeammates**(`player_pawn_a`, `player_pawn_b`): `boolean`

#### Parameters

##### player\_pawn\_a

`CSPlayerPawn`

##### player\_pawn\_b

`CSPlayerPawn`

#### Returns

`boolean`

***

### \_recordKill()

> **\_recordKill**(`player_pawn_attacker`, `player_pawn_death`, `weapon_name`): `void`

#### Parameters

##### player\_pawn\_attacker

`CSPlayerPawn`

##### player\_pawn\_death

`CSPlayerPawn`

##### weapon\_name

`string`

#### Returns

`void`

***

### \_recordDeath()

> **\_recordDeath**(`player_pawn`): `void`

#### Parameters

##### player\_pawn

`CSPlayerPawn`

#### Returns

`void`

***

### OnPlayerKill()

> **OnPlayerKill**(`event`): `void`

Instance.OnPlayerKill

#### Parameters

##### event

`any`

#### Returns

`void`

#### Overrides

[`System`](../../Base/classes/System.md).[`OnPlayerKill`](../../Base/classes/System.md#onplayerkill)
