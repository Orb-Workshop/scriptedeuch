[scriptedeuch](../../../../README.md) / [Entity](../README.md) / FuncMoveLinear

# FuncMoveLinear

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`BaseModelEntity`](BaseModelEntity.md)

## Constructors

### Constructor

> **new FuncMoveLinear**(`entity`): `FuncMoveLinear`

#### Parameters

##### entity

`Entity`

#### Returns

`FuncMoveLinear`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`constructor`](BaseModelEntity.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `FuncMoveLinear`

#### Parameters

##### e

`Entity`

#### Returns

`FuncMoveLinear`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`From`](BaseModelEntity.md#from)

***

### Find()

> `static` **Find**(`r`): `FuncMoveLinear`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`FuncMoveLinear`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`Find`](BaseModelEntity.md#find)

***

### FindAll()

> `static` **FindAll**(`r`): `FuncMoveLinear`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`FuncMoveLinear`[]

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`FindAll`](BaseModelEntity.md#findall)

***

### Open()

> **Open**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Close()

> **Close**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetPosition()

> **SetPosition**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### ResetPosition()

> **ResetPosition**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetSpeed()

> **SetSpeed**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### TeleportToTarget()

> **TeleportToTarget**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetMoveDistanceFromStart()

> **SetMoveDistanceFromStart**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetMoveDistanceFromEnd()

> **SetMoveDistanceFromEnd**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### OnFullyOpened()

> **OnFullyOpened**(`callback`): `FuncMoveLinear`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncMoveLinear`

***

### OnFullyClosed()

> **OnFullyClosed**(`callback`): `FuncMoveLinear`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncMoveLinear`
