[scriptedeuch](../../../../README.md) / [Actor](../README.md) / PlayerMount

# PlayerMount

Actor Component to mount a player to a prop_dynamic, or similar moveable entity.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`Actor`](../../Base/classes/Actor.md)

## Constructors

### Constructor

> **new PlayerMount**(`player_pawn`, `__namedParameters`): `PlayerMount`

#### Parameters

##### player\_pawn

`CSPlayerPawn`

##### \_\_namedParameters

###### mount_entity

`Entity`

###### mount_offset?

[`Vector3`](../../Math/classes/Vector3.md)

#### Returns

`PlayerMount`

#### Overrides

[`Actor`](../../Base/classes/Actor.md).[`constructor`](../../Base/classes/Actor.md#constructor)

## Properties

### Tag

> `static` **Tag**: `string` = `"PlayerMountTag"`

***

### player\_pawn

> **player\_pawn**: `CSPlayerPawn`

***

### mount\_entity

> **mount\_entity**: `Entity`

***

### mount\_offset

> **mount\_offset**: [`Vector3`](../../Math/classes/Vector3.md)

***

### listener

> **listener**: [`Listener`](../../Event/classes/Listener.md)

***

### global\_listener

> **global\_listener**: [`Listener`](../../Event/classes/Listener.md)

## Methods

### InitEventListeners()

> **InitEventListeners**(): `void`

#### Returns

`void`

***

### IsMounted()

> `static` **IsMounted**(`player`): `boolean`

#### Parameters

##### player

`CSPlayerPawn`

#### Returns

`boolean`

***

### UnMountPlayer()

> **UnMountPlayer**(): `void`

#### Returns

`void`

***

### Dispose()

> **Dispose**(): `void`

Override Interface Method. Called after an actor has been made dirty,
and has been removed from the actor pool

#### Returns

`void`

#### Overrides

[`Actor`](../../Base/classes/Actor.md).[`Dispose`](../../Base/classes/Actor.md#dispose)

***

### Think()

> **Think**(): `void`

Override Method. Is called at the `think_interval`.

#### Returns

`void`

#### Overrides

[`Actor`](../../Base/classes/Actor.md).[`Think`](../../Base/classes/Actor.md#think)
