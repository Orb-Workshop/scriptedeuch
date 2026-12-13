[scriptedeuch](../../../../README.md) / [Entity](../README.md) / FuncButton

# FuncButton

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`BaseModelEntity`](BaseModelEntity.md)

## Constructors

### Constructor

> **new FuncButton**(`entity`): `FuncButton`

#### Parameters

##### entity

`Entity`

#### Returns

`FuncButton`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`constructor`](BaseModelEntity.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `FuncButton`

#### Parameters

##### e

`Entity`

#### Returns

`FuncButton`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`From`](BaseModelEntity.md#from)

***

### Find()

> `static` **Find**(`r`): `FuncButton`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`FuncButton`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`Find`](BaseModelEntity.md#find)

***

### FindAll()

> `static` **FindAll**(`r`): `FuncButton`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`FuncButton`[]

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`FindAll`](BaseModelEntity.md#findall)

***

### Enable()

> **Enable**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Disable()

> **Disable**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Lock()

> **Lock**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Unlock()

> **Unlock**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Press()

> **Press**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### PressIn()

> **PressIn**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### PressOut()

> **PressOut**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### OnPressed()

> **OnPressed**(`callback`): `FuncButton`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncButton`

***

### OnUseLocked()

> **OnUseLocked**(`callback`): `FuncButton`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncButton`

***

### OnDamaged()

> **OnDamaged**(`callback`): `FuncButton`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncButton`

***

### OnIn()

> **OnIn**(`callback`): `FuncButton`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncButton`

***

### OnOut()

> **OnOut**(`callback`): `FuncButton`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncButton`

***

### OnTouching()

> **OnTouching**(`callback`): `FuncButton`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncButton`
