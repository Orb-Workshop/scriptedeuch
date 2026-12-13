[scriptedeuch](../../../../README.md) / [Entity](../README.md) / LogicRelay

# LogicRelay

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`EntityHelper`](EntityHelper.md)

## Constructors

### Constructor

> **new LogicRelay**(`entity`): `LogicRelay`

#### Parameters

##### entity

`Entity`

#### Returns

`LogicRelay`

#### Overrides

[`EntityHelper`](EntityHelper.md).[`constructor`](EntityHelper.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `LogicRelay`

#### Parameters

##### e

`Entity`

#### Returns

`LogicRelay`

***

### Find()

> `static` **Find**(`r`): `LogicRelay`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`LogicRelay`

***

### FindAll()

> `static` **FindAll**(`r`): `LogicRelay`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`LogicRelay`[]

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

### Toggle()

> **Toggle**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Trigger()

> **Trigger**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### CancelPending()

> **CancelPending**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### OnTrigger()

> **OnTrigger**(`callback`): `LogicRelay`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`LogicRelay`

***

### OnKilled()

> **OnKilled**(`callback`): `LogicRelay`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`LogicRelay`

***

### OnSpawn()

> **OnSpawn**(`callback`): `LogicRelay`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`LogicRelay`
