[scriptedeuch](../../../../README.md) / [Entity](../README.md) / TriggerMultiple

# TriggerMultiple

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`EntityHelper`](EntityHelper.md)

## Constructors

### Constructor

> **new TriggerMultiple**(`entity`): `TriggerMultiple`

#### Parameters

##### entity

`Entity`

#### Returns

`TriggerMultiple`

#### Overrides

[`EntityHelper`](EntityHelper.md).[`constructor`](EntityHelper.md#constructor)

## Methods

### From()

> `static` **From**(`entity`): `TriggerMultiple`

#### Parameters

##### entity

`Entity`

#### Returns

`TriggerMultiple`

***

### Find()

> `static` **Find**(`r`): `TriggerMultiple`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`TriggerMultiple`

***

### FindAll()

> `static` **FindAll**(`r`): `TriggerMultiple`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`TriggerMultiple`[]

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

### TouchTest()

> **TouchTest**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### OnStartTouch()

> **OnStartTouch**(`callback`): `TriggerMultiple`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`TriggerMultiple`

***

### OnStartTouchAll()

> **OnStartTouchAll**(`callback`): `TriggerMultiple`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`TriggerMultiple`

***

### OnEndTouch()

> **OnEndTouch**(`callback`): `TriggerMultiple`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`TriggerMultiple`

***

### OnEndTouchAll()

> **OnEndTouchAll**(`callback`): `TriggerMultiple`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`TriggerMultiple`

***

### OnTrigger()

> **OnTrigger**(`callback`): `TriggerMultiple`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`TriggerMultiple`

***

### OnTouching()

> **OnTouching**(`callback`): `TriggerMultiple`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`TriggerMultiple`

***

### OnTouchingEachEntity()

> **OnTouchingEachEntity**(`callback`): `TriggerMultiple`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`TriggerMultiple`

***

### OnNotTouching()

> **OnNotTouching**(`callback`): `TriggerMultiple`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`TriggerMultiple`
