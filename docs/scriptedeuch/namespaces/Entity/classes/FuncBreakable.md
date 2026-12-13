[scriptedeuch](../../../../README.md) / [Entity](../README.md) / FuncBreakable

# FuncBreakable

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`BaseModelEntity`](BaseModelEntity.md)

### Extended by

- [`PropDynamic`](PropDynamic.md)
- [`PropPhysicsMultiplayer`](PropPhysicsMultiplayer.md)

## Constructors

### Constructor

> **new FuncBreakable**(`entity`): `FuncBreakable`

#### Parameters

##### entity

`Entity`

#### Returns

`FuncBreakable`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`constructor`](BaseModelEntity.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `FuncBreakable`

#### Parameters

##### e

`Entity`

#### Returns

`FuncBreakable`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`From`](BaseModelEntity.md#from)

***

### Find()

> `static` **Find**(`r`): `FuncBreakable`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`FuncBreakable`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`Find`](BaseModelEntity.md#find)

***

### FindAll()

> `static` **FindAll**(`r`): `FuncBreakable`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`FuncBreakable`[]

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`FindAll`](BaseModelEntity.md#findall)

***

### Break()

> **Break**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetHealth()

> **SetHealth**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

#### Overrides

`BaseModelEntity.SetHealth`

***

### AddHealth()

> **AddHealth**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### RemoveHealth()

> **RemoveHealth**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetMass()

> **SetMass**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### OnBreak()

> **OnBreak**(`callback`): `FuncBreakable`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncBreakable`

***

### OnHealthChanged()

> **OnHealthChanged**(`callback`): `FuncBreakable`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncBreakable`
