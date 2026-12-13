[scriptedeuch](../../../../README.md) / [Entity](../README.md) / PathTrack

# PathTrack

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`BaseModelEntity`](BaseModelEntity.md)

## Constructors

### Constructor

> **new PathTrack**(`entity`): `PathTrack`

#### Parameters

##### entity

`Entity`

#### Returns

`PathTrack`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`constructor`](BaseModelEntity.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `PathTrack`

#### Parameters

##### e

`Entity`

#### Returns

`PathTrack`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`From`](BaseModelEntity.md#from)

***

### Find()

> `static` **Find**(`r`): `PathTrack`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`PathTrack`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`Find`](BaseModelEntity.md#find)

***

### FindAll()

> `static` **FindAll**(`r`): `PathTrack`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`PathTrack`[]

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`FindAll`](BaseModelEntity.md#findall)

***

### TogglePath()

> **TogglePath**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### EnablePath()

> **EnablePath**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### DisablePath()

> **DisablePath**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### ToggleAlternatePath()

> **ToggleAlternatePath**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### EnableAlternatePath()

> **EnableAlternatePath**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### DisableAlternatePath()

> **DisableAlternatePath**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### OnPass()

> **OnPass**(`callback`): `PathTrack`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PathTrack`
