[scriptedeuch](../../../../README.md) / [System](../README.md) / Dialog

# Dialog

Mountable System Abstraction.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`System`](../../Base/classes/System.md)

## Constructors

### Constructor

> **new Dialog**(`_opts?`): `DialogSystem`

#### Parameters

##### \_opts?

`any` = `{}`

#### Returns

`DialogSystem`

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

### CreateDialog()

> **CreateDialog**(`opts?`): `Dialog`

#### Parameters

##### opts?

`any` = `{}`

#### Returns

`Dialog`

***

### Think()

> **Think**(): `void`

Replacement for `Instance.SetThink()` when mounted with `Mount`.

#### Returns

`void`

#### Overrides

[`System`](../../Base/classes/System.md).[`Think`](../../Base/classes/System.md#think)
