[scriptedeuch](../../../../README.md) / [Entity](../README.md) / PointSoundEvent

# PointSoundEvent

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`EntityHelper`](EntityHelper.md)

## Constructors

### Constructor

> **new PointSoundEvent**(`entity`): `PointSoundEvent`

#### Parameters

##### entity

`Entity`

#### Returns

`PointSoundEvent`

#### Overrides

[`EntityHelper`](EntityHelper.md).[`constructor`](EntityHelper.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `PointSoundEvent`

#### Parameters

##### e

`Entity`

#### Returns

`PointSoundEvent`

***

### Find()

> `static` **Find**(`r`): `PointSoundEvent`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`PointSoundEvent`

***

### FindAll()

> `static` **FindAll**(`r`): `PointSoundEvent`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`PointSoundEvent`[]

***

### SetSoundEventName()

> **SetSoundEventName**(`soundevent_name`, `opts?`): `void`

#### Parameters

##### soundevent\_name

`string`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### StartSound()

> **StartSound**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### StopSound()

> **StopSound**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### OnSoundFinished()

> **OnSoundFinished**(`callback`): `PointSoundEvent`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PointSoundEvent`
