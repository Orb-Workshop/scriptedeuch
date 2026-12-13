[scriptedeuch](../../../../README.md) / [Grid](../README.md) / Grid3D

# Grid3D\<T\>

## Type Parameters

### T

`T` = `number`

## Implements

- [`GridType`](../interfaces/GridType.md)\<`T`\>

## Constructors

### Constructor

> **new Grid3D**\<`T`\>(`obj?`): `Grid3D`\<`T`\>

#### Parameters

##### obj?

`Grid3DOptions`\<`T`\> = `{}`

#### Returns

`Grid3D`\<`T`\>

## Properties

### data

> **data**: `T`[] = `[]`

***

### width

> **width**: `number`

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`width`](../interfaces/GridType.md#width)

***

### height

> **height**: `number`

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`height`](../interfaces/GridType.md#height)

***

### depth

> **depth**: `number`

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`depth`](../interfaces/GridType.md#depth)

***

### sentinel

> **sentinel**: `T`

## Methods

### clone()

> **clone**(): `Grid3D`\<`T`\>

#### Returns

`Grid3D`\<`T`\>

***

### size()

> **size**(): `number`

#### Returns

`number`

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`size`](../interfaces/GridType.md#size)

***

### index()

> **index**(`x`, `y`, `z?`): `number`

#### Parameters

##### x

`number`

##### y

`number`

##### z?

`number` = `0`

#### Returns

`number`

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`index`](../interfaces/GridType.md#index)

***

### forEachIndex()

> **forEachIndex**(`f`): `void`

#### Parameters

##### f

(`i`, `j`, `k`) => `void`

#### Returns

`void`

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`forEachIndex`](../interfaces/GridType.md#foreachindex)

***

### forEachGlobalIndex()

> **forEachGlobalIndex**(`f`): `void`

#### Parameters

##### f

(`i`, `j`, `k`) => `void`

#### Returns

`void`

***

### getAt()

> **getAt**(`i`, `j`, `k?`): `T`

#### Parameters

##### i

`number`

##### j

`number`

##### k?

`number` = `0`

#### Returns

`T`

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`getAt`](../interfaces/GridType.md#getat)

***

### getAtIndex()

> **getAtIndex**(`idx`): `T`

#### Parameters

##### idx

`number`

#### Returns

`T`

***

### setAt()

> **setAt**(`i`, `j`, `k`, `value`): `void`

#### Parameters

##### i

`number`

##### j

`number`

##### k

`number`

##### value

`T`

#### Returns

`void`

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`setAt`](../interfaces/GridType.md#setat)

***

### hasAt()

> **hasAt**(`i`, `j`, `k?`): `boolean`

#### Parameters

##### i

`number`

##### j

`number`

##### k?

`number` = `0`

#### Returns

`boolean`

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`hasAt`](../interfaces/GridType.md#hasat)

***

### locateElement()

> **locateElement**(`x`, `y`, `z?`): `T`

Will return an element of the Grid approximately within bounds
of the provided `x`, `y`, and/or `z`.

Note:

- Sanitizes the input for out-of-bounds number values to the
  closest coordinates.

- Errors for non-number values

#### Parameters

##### x

`number`

##### y

`number`

##### z?

`number` = `0`

#### Returns

`T`

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`locateElement`](../interfaces/GridType.md#locateelement)

***

### fitsSubGrid()

> **fitsSubGrid**(`opts`): `boolean`

Returns true if a SubGrid with the given attributes will fit
within the current Grid3D

#### Parameters

##### opts

`Grid3DSlice`

#### Returns

`boolean`

***

### subGrid()

> **subGrid**(`opts`): [`SubGrid`](SubGrid.md)\<`T`\>

Returns a 'SubGrid' of the current Grid3D. Representing a
fraction of the original Grid3D.

Notes:

- Can be used with PathFinding and Procgen as a traditional
Grid3D.

- SubGrids can also be converted into a BBox3, to check
  intersections, between grids.

#### Parameters

##### opts

`Grid3DSlice`

#### Returns

[`SubGrid`](SubGrid.md)\<`T`\>

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`subGrid`](../interfaces/GridType.md#subgrid)

***

### toBBox3()

> **toBBox3**(): [`BBox3`](../../Math/classes/BBox3.md)

#### Returns

[`BBox3`](../../Math/classes/BBox3.md)

***

### lens()

> **lens**(`x`, `y`, `z?`): [`GridLens`](GridLens.md)\<`T`\>

#### Parameters

##### x

`number`

##### y

`number`

##### z?

`number` = `0`

#### Returns

[`GridLens`](GridLens.md)\<`T`\>

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`lens`](../interfaces/GridType.md#lens)

***

### lensFromIndex()

> **lensFromIndex**(`idx`): [`GridLens`](GridLens.md)\<`T`\>

#### Parameters

##### idx

`number`

#### Returns

[`GridLens`](GridLens.md)\<`T`\>

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`lensFromIndex`](../interfaces/GridType.md#lensfromindex)

***

### subView()

> **subView**(): [`SubView`](SubView.md)\<`T`\>

#### Returns

[`SubView`](SubView.md)\<`T`\>
