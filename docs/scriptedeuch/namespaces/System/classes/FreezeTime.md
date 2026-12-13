[scriptedeuch](../../../../README.md) / [System](../README.md) / FreezeTime

# FreezeTime

Mountable System Abstraction.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`System`](../../Base/classes/System.md)

## Constructors

### Constructor

> **new FreezeTime**(): `FreezeTimeSystem`

#### Returns

`FreezeTimeSystem`

#### Overrides

[`System`](../../Base/classes/System.md).[`constructor`](../../Base/classes/System.md#constructor)

## Methods

### GetElapsedFreezeTime()

> **GetElapsedFreezeTime**(): `number`

The elapsed amount of time since the round began, and the match has been frozen.

#### Returns

`number`

***

### GetElapsedRoundTime()

> **GetElapsedRoundTime**(): `number`

Returns the elapsed time since the round started, taking into
account the freeze time.

Note:

- During the frozen period, this should be zero.

#### Returns

`number`

***

### OnRoundStart()

> **OnRoundStart**(): `void`

Instance.OnRoundStart

#### Returns

`void`

#### Overrides

[`System`](../../Base/classes/System.md).[`OnRoundStart`](../../Base/classes/System.md#onroundstart)

***

### OnRoundEnd()

> **OnRoundEnd**(): `void`

Instance.OnRoundEnd

#### Returns

`void`

#### Overrides

[`System`](../../Base/classes/System.md).[`OnRoundEnd`](../../Base/classes/System.md#onroundend)

***

### Think()

> **Think**(): `void`

Replacement for `Instance.SetThink()` when mounted with `Mount`.

#### Returns

`void`

#### Overrides

[`System`](../../Base/classes/System.md).[`Think`](../../Base/classes/System.md#think)
