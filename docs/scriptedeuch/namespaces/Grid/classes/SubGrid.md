[scriptedeuch](../../../../README.md) / [Grid](../README.md) / SubGrid

# SubGrid\<T\>

## Type Parameters

### T

`T` = `number`

## Implements

- [`GridType`](../interfaces/GridType.md)\<`T`\>

## Constructors

### Constructor

> **new SubGrid**\<`T`\>(`obj`): `SubGrid`\<`T`\>

#### Parameters

##### obj

###### parent

[`Grid3D`](Grid3D.md)\<`T`\>

###### x

`number`

###### y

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

`SubGrid`\<`T`\>

## Properties

### parent

> **parent**: [`Grid3D`](Grid3D.md)\<`T`\>

***

### x

> **x**: `number`

***

### y

> **y**: `number`

***

### z

> **z**: `number`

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

## Methods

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

> **locateElement**(`i`, `j`, `k`): `T`

#### Parameters

##### i

`number`

##### j

`number`

##### k

`number`

#### Returns

`T`

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`locateElement`](../interfaces/GridType.md#locateelement)

***

### fitsSubGrid()

> **fitsSubGrid**(`opts`): `boolean`

Returns true if a SubGrid with the given attributes will fit
within the current SubGrid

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

`boolean`

***

### size()

> **size**(): `number`

#### Returns

`number`

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`size`](../interfaces/GridType.md#size)

***

### index()

> **index**(`i`, `j`, `k`): `number`

#### Parameters

##### i

`number`

##### j

`number`

##### k

`number`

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

### subGrid()

> **subGrid**(`opts`): `SubGrid`\<`T`\>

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

`SubGrid`\<`T`\>

#### Implementation of

[`GridType`](../interfaces/GridType.md).[`subGrid`](../interfaces/GridType.md#subgrid)

***

### toBBox3()

> **toBBox3**(): [`BBox3`](../../Math/classes/BBox3.md)

#### Returns

[`BBox3`](../../Math/classes/BBox3.md)

***

### setOwner()

> **setOwner**(`owner`): `SubGrid`\<`T`\>

#### Parameters

##### owner

[`Grid3D`](Grid3D.md)\<`T`\>

#### Returns

`SubGrid`\<`T`\>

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

***

### toPopulatedSubView()

> **toPopulatedSubView**(): [`SubView`](SubView.md)\<`T`\>

#### Returns

[`SubView`](SubView.md)\<`T`\>
