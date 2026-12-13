[scriptedeuch](../../../../README.md) / [Base](../README.md) / ThinkTask

# ThinkTask

Implementation of Actor as a repeatable think function task.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`Actor`](Actor.md)

## Constructors

### Constructor

> **new ThinkTask**(`callback`, `interval?`): `ThinkTask`

#### Parameters

##### callback

`ThinkCallback`

##### interval?

`number` = `1.0`

#### Returns

`ThinkTask`

#### Overrides

[`Actor`](Actor.md).[`constructor`](Actor.md#constructor)

## Methods

### Think()

> **Think**(): `void`

Override Method. Is called at the `think_interval`.

#### Returns

`void`

#### Overrides

[`Actor`](Actor.md).[`Think`](Actor.md#think)
