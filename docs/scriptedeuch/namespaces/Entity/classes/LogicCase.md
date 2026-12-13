[scriptedeuch](../../../../README.md) / [Entity](../README.md) / LogicCase

# LogicCase

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`EntityHelper`](EntityHelper.md)

## Constructors

### Constructor

> **new LogicCase**(`entity`): `LogicCase`

#### Parameters

##### entity

`Entity`

#### Returns

`LogicCase`

#### Overrides

[`EntityHelper`](EntityHelper.md).[`constructor`](EntityHelper.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `LogicCase`

#### Parameters

##### e

`Entity`

#### Returns

`LogicCase`

***

### Find()

> `static` **Find**(`r`): `LogicCase`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`LogicCase`

***

### FindAll()

> `static` **FindAll**(`r`): `LogicCase`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`LogicCase`[]

***

### InValue()

> **InValue**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### PickRandom()

> **PickRandom**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### PickRandomShuffle()

> **PickRandomShuffle**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### ResetShuffle()

> **ResetShuffle**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### OnKilled()

> **OnKilled**(`callback`): `LogicCase`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`LogicCase`

***

### OnDefault()

> **OnDefault**(`callback`): `LogicCase`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`LogicCase`

***

### OnCase()

> **OnCase**(`case_number`, `callback`): `LogicCase`

#### Parameters

##### case\_number

`number`

##### callback

`ConnectOutputCallback`

#### Returns

`LogicCase`
