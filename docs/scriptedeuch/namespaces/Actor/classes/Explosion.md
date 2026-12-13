[scriptedeuch](../../../../README.md) / [Actor](../README.md) / Explosion

# Explosion

Allows you to perform an 'explosion effect' at the given
`position`, which damages players and applies a force. The damage can be attributed to a player.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`Actor`](../../Base/classes/Actor.md)

## Constructors

### Constructor

> **new Explosion**(`__namedParameters`): `Explosion`

#### Parameters

##### \_\_namedParameters

###### position?

[`Vector3`](../../Math/classes/Vector3.md) = `Math.Vector3.Zero`

###### radius?

`number` = `400`

###### force_falloff?

`number` = `50`

###### damage_falloff?

`number` = `25`

###### force?

`number` = `1000`

###### damage?

`number` = `100`

###### debug?

`boolean` = `true`

#### Returns

`Explosion`

#### Overrides

[`Actor`](../../Base/classes/Actor.md).[`constructor`](../../Base/classes/Actor.md#constructor)

## Properties

### Tag

> `static` **Tag**: `string` = `"ExplosionTag"`

## Methods

### GetPlayers()

> `static` **GetPlayers**(): `CSPlayerPawn`[]

#### Returns

`CSPlayerPawn`[]

***

### GetAlivePlayers()

> `static` **GetAlivePlayers**(): `CSPlayerPawn`[]

#### Returns

`CSPlayerPawn`[]

***

### Explode()

> **Explode**(`inflictor?`): `void` \| `Explosion`

#### Parameters

##### inflictor?

`CSPlayerPawn` | `null`

#### Returns

`void` \| `Explosion`
