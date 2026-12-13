[scriptedeuch](../../../../README.md) / [Entity](../README.md) / MoveableSoundEvent

# MoveableSoundEvent

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`EntityHelper`](EntityHelper.md)

## Constructors

### Constructor

> **new MoveableSoundEvent**(`propDynamic`, `soundEvent`): `MoveableSoundEvent`

#### Parameters

##### propDynamic

`Entity`

##### soundEvent

`Entity`

#### Returns

`MoveableSoundEvent`

#### Overrides

[`EntityHelper`](EntityHelper.md).[`constructor`](EntityHelper.md#constructor)

## Methods

### Spawn()

> `static` **Spawn**(`soundevent_name`, `position?`): `MoveableSoundEvent`

#### Parameters

##### soundevent\_name

`string`

##### position?

`Vector` = `SEMath.Vector3.Zero`

#### Returns

`MoveableSoundEvent`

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
