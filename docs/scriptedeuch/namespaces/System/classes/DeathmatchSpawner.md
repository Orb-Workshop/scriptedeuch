[scriptedeuch](../../../../README.md) / [System](../README.md) / DeathmatchSpawner

# DeathmatchSpawner

Implementations which extend the abstract `Base.System` class.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`System`](../../Base/classes/System.md)

## Constructors

### Constructor

> **new DeathmatchSpawner**(): `DeathmatchSpawnerSystem`

#### Returns

`DeathmatchSpawnerSystem`

#### Overrides

[`System`](../../Base/classes/System.md).[`constructor`](../../Base/classes/System.md#constructor)

## Methods

### RetrievePlayerSpawns()

> `static` **RetrievePlayerSpawns**(): `Entity`[]

#### Returns

`Entity`[]

***

### GetPlayerControllers()

> `static` **GetPlayerControllers**(): `CSPlayerController`[]

#### Returns

`CSPlayerController`[]

***

### GetActivePlayers()

> `static` **GetActivePlayers**(): `CSPlayerController`[]

#### Returns

`CSPlayerController`[]

***

### GetAlivePlayers()

> `static` **GetAlivePlayers**(): `CSPlayerController`[]

#### Returns

`CSPlayerController`[]

***

### GetDeadPlayers()

> `static` **GetDeadPlayers**(): `CSPlayerController`[]

#### Returns

`CSPlayerController`[]

***

### \_disableAllSpawners()

> **\_disableAllSpawners**(): `void`

#### Returns

`void`

***

### \_enableSpawner()

> **\_enableSpawner**(`spawner`): `void`

#### Parameters

##### spawner

`Entity`

#### Returns

`void`

***

### \_getDisabledSpawners()

> **\_getDisabledSpawners**(): `Entity`[]

#### Returns

`Entity`[]

***

### \_scoreSpawner()

> **\_scoreSpawner**(`spawner`): \[`Entity`, `number`\]

#### Parameters

##### spawner

`Entity`

#### Returns

\[`Entity`, `number`\]

***

### Think()

> **Think**(): `void`

Replacement for `Instance.SetThink()` when mounted with `Mount`.

#### Returns

`void`

#### Overrides

[`System`](../../Base/classes/System.md).[`Think`](../../Base/classes/System.md#think)

***

### OnPlayerKill()

> **OnPlayerKill**(): `void`

Instance.OnPlayerKill

#### Returns

`void`

#### Overrides

[`System`](../../Base/classes/System.md).[`OnPlayerKill`](../../Base/classes/System.md#onplayerkill)

***

### OnPlayerActivate()

> **OnPlayerActivate**(): `void`

Instance.OnPlayerActivate

#### Returns

`void`

#### Overrides

[`System`](../../Base/classes/System.md).[`OnPlayerActivate`](../../Base/classes/System.md#onplayeractivate)
