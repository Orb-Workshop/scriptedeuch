[scriptedeuch](../../../../README.md) / [System](../README.md) / Scheduling

# Scheduling

Mountable System Abstraction.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`System`](../../Base/classes/System.md)

## Constructors

### Constructor

> **new Scheduling**(): `SchedulingSystem`

#### Returns

`SchedulingSystem`

#### Overrides

[`System`](../../Base/classes/System.md).[`constructor`](../../Base/classes/System.md#constructor)

## Methods

### setTimeout()

> **setTimeout**(`callback`, `ms`): `number`

#### Parameters

##### callback

() => `void`

##### ms

`number`

#### Returns

`number`

***

### setInterval()

> **setInterval**(`callback`, `ms`): `number`

#### Parameters

##### callback

() => `void`

##### ms

`number`

#### Returns

`number`

***

### clearTimeout()

> **clearTimeout**(`id`): `void`

#### Parameters

##### id

`number`

#### Returns

`void`

***

### clearInterval()

> **clearInterval**(`id`): `void`

#### Parameters

##### id

`number`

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
