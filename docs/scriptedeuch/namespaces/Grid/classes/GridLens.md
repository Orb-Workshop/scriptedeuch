[scriptedeuch](../../../../README.md) / [Grid](../README.md) / GridLens

# GridLens\<T\>

## Type Parameters

### T

`T`

## Constructors

### Constructor

> **new GridLens**\<`T`\>(`parent`, `x`, `y`, `z`): `GridLens`\<`T`\>

#### Parameters

##### parent

[`GridType`](../interfaces/GridType.md)\<`T`\>

##### x

`number`

##### y

`number`

##### z

`number`

#### Returns

`GridLens`\<`T`\>

## Properties

### parent

> **parent**: [`GridType`](../interfaces/GridType.md)\<`T`\>

***

### x

> **x**: `number`

***

### y

> **y**: `number`

***

### z

> **z**: `number`

## Methods

### clone()

> **clone**(): `GridLens`\<`T`\>

#### Returns

`GridLens`\<`T`\>

***

### get()

> **get**(): `T`

#### Returns

`T`

***

### set()

> **set**(`v`): `void`

#### Parameters

##### v

`T`

#### Returns

`void`

***

### isEqual()

> **isEqual**(`o`): `boolean`

#### Parameters

##### o

`GridLens`\<`T`\>

#### Returns

`boolean`

***

### top()

> **top**(): `GridLens`\<`T`\> \| `null`

#### Returns

`GridLens`\<`T`\> \| `null`

***

### bottom()

> **bottom**(): `GridLens`\<`T`\> \| `null`

#### Returns

`GridLens`\<`T`\> \| `null`

***

### up()

> **up**(): `GridLens`\<`T`\> \| `null`

#### Returns

`GridLens`\<`T`\> \| `null`

***

### right()

> **right**(): `GridLens`\<`T`\> \| `null`

#### Returns

`GridLens`\<`T`\> \| `null`

***

### down()

> **down**(): `GridLens`\<`T`\> \| `null`

#### Returns

`GridLens`\<`T`\> \| `null`

***

### left()

> **left**(): `GridLens`\<`T`\> \| `null`

#### Returns

`GridLens`\<`T`\> \| `null`

***

### withOwner()

> **withOwner**(`g`): `GridLens`\<`T`\>

#### Parameters

##### g

[`GridType`](../interfaces/GridType.md)\<`T`\>

#### Returns

`GridLens`\<`T`\>
