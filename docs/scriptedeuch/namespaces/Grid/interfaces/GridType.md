[scriptedeuch](../../../../README.md) / [Grid](../README.md) / GridType

# GridType\<T\>

## Type Parameters

### T

`T`

## Properties

### width

> **width**: `number`

***

### height

> **height**: `number`

***

### depth

> **depth**: `number`

## Methods

### size()

> **size**(): `number`

#### Returns

`number`

***

### index()

> **index**(`x`, `y`, `z`): `number`

#### Parameters

##### x

`number`

##### y

`number`

##### z

`number`

#### Returns

`number`

***

### forEachIndex()

> **forEachIndex**(`f`): `void`

#### Parameters

##### f

(`i`, `j`, `k`) => `void`

#### Returns

`void`

***

### getAt()

> **getAt**(`i`, `j`, `k`): `T`

#### Parameters

##### i

`number`

##### j

`number`

##### k

`number`

#### Returns

`T`

***

### setAt()

> **setAt**(`i`, `j`, `k`, `v`): `void`

#### Parameters

##### i

`number`

##### j

`number`

##### k

`number`

##### v

`T`

#### Returns

`void`

***

### hasAt()

> **hasAt**(`i`, `j`, `k`): `boolean`

#### Parameters

##### i

`number`

##### j

`number`

##### k

`number`

#### Returns

`boolean`

***

### locateElement()

> **locateElement**(`x`, `y`, `z`): `T`

#### Parameters

##### x

`number`

##### y

`number`

##### z

`number`

#### Returns

`T`

***

### lens()

> **lens**(`x`, `y`, `z?`): [`GridLens`](../classes/GridLens.md)\<`T`\>

#### Parameters

##### x

`number`

##### y

`number`

##### z?

`number`

#### Returns

[`GridLens`](../classes/GridLens.md)\<`T`\>

***

### lensFromIndex()

> **lensFromIndex**(`idx`): [`GridLens`](../classes/GridLens.md)\<`T`\>

#### Parameters

##### idx

`number`

#### Returns

[`GridLens`](../classes/GridLens.md)\<`T`\>

***

### subGrid()

> **subGrid**(`opts`): [`SubGrid`](../classes/SubGrid.md)\<`T`\>

#### Parameters

##### opts

###### x?

`number`

###### y?

`number`

###### z?

`number`

###### width?

`number`

###### height?

`number`

###### depth?

`number`

#### Returns

[`SubGrid`](../classes/SubGrid.md)\<`T`\>
