[scriptedeuch](../../../../README.md) / [Entity](../README.md) / TriggerTeleport

# TriggerTeleport

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`EntityHelper`](EntityHelper.md)

## Constructors

### Constructor

> **new TriggerTeleport**(`entity`): `TriggerTeleport`

#### Parameters

##### entity

`Entity`

#### Returns

`TriggerTeleport`

#### Overrides

[`EntityHelper`](EntityHelper.md).[`constructor`](EntityHelper.md#constructor)

## Methods

### From()

> `static` **From**(`entity`): `TriggerTeleport`

#### Parameters

##### entity

`Entity`

#### Returns

`TriggerTeleport`

***

### Find()

> `static` **Find**(`r`): `TriggerTeleport`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`TriggerTeleport`

***

### FindAll()

> `static` **FindAll**(`r`): `TriggerTeleport`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`TriggerTeleport`[]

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

### OnKilled()

> **OnKilled**(`callback`): `TriggerTeleport`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`TriggerTeleport`

***

### OnStartTouch()

> **OnStartTouch**(`callback`): `TriggerTeleport`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`TriggerTeleport`

***

### OnStartTouchAll()

> **OnStartTouchAll**(`callback`): `TriggerTeleport`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`TriggerTeleport`

***

### OnEndTouch()

> **OnEndTouch**(`callback`): `TriggerTeleport`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`TriggerTeleport`

***

### OnEndTouchAll()

> **OnEndTouchAll**(`callback`): `TriggerTeleport`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`TriggerTeleport`
