[scriptedeuch](../../../../README.md) / [System](../README.md) / PlayerModelChanger

# PlayerModelChanger

Mountable System Abstraction.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`System`](../../Base/classes/System.md)

## Constructors

### Constructor

> **new PlayerModelChanger**(`__namedParameters`): `PlayerModelChangerSystem`

#### Parameters

##### \_\_namedParameters

###### point_script_targetname?

`string`

###### script_input_name?

`string` = `"SetRandomModel"`

###### t_models?

`string`[] = `...`

###### t_colors?

`Color`[] = `...`

###### ct_models?

`string`[] = `...`

###### ct_colors?

`Color`[] = `...`

#### Returns

`PlayerModelChangerSystem`

#### Overrides

[`System`](../../Base/classes/System.md).[`constructor`](../../Base/classes/System.md#constructor)

## Methods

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
