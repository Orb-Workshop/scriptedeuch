[scriptedeuch](../../../../README.md) / [Entity](../README.md) / MathCounter

# MathCounter

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`EntityHelper`](EntityHelper.md)

## Constructors

### Constructor

> **new MathCounter**(`entity`): `MathCounter`

#### Parameters

##### entity

`Entity`

#### Returns

`MathCounter`

#### Overrides

[`EntityHelper`](EntityHelper.md).[`constructor`](EntityHelper.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `MathCounter`

#### Parameters

##### e

`Entity`

#### Returns

`MathCounter`

***

### Find()

> `static` **Find**(`r`): `MathCounter`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`MathCounter`

***

### FindAll()

> `static` **FindAll**(`r`): `MathCounter`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`MathCounter`[]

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

### Add()

> **Add**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Subtract()

> **Subtract**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Multiply()

> **Multiply**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Divide()

> **Divide**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetValue()

> **SetValue**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### GetValue()

> **GetValue**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetValueNoFire()

> **SetValueNoFire**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetHitMax()

> **SetHitMax**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetHitMin()

> **SetHitMin**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### OnKilled()

> **OnKilled**(`callback`): `MathCounter`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`MathCounter`

***

### OutValue()

> **OutValue**(`callback`): `MathCounter`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`MathCounter`

***

### OnHitMin()

> **OnHitMin**(`callback`): `MathCounter`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`MathCounter`

***

### OnHitMax()

> **OnHitMax**(`callback`): `MathCounter`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`MathCounter`

***

### OnChangedFromMin()

> **OnChangedFromMin**(`callback`): `MathCounter`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`MathCounter`

***

### OnChangedFromMax()

> **OnChangedFromMax**(`callback`): `MathCounter`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`MathCounter`

***

### OnGetValue()

> **OnGetValue**(`callback`): `MathCounter`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`MathCounter`
