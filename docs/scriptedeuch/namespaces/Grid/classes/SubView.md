[scriptedeuch](../../../../README.md) / [Grid](../README.md) / SubView

# SubView\<T\>

## Type Parameters

### T

`T`

## Constructors

### Constructor

> **new SubView**\<`T`\>(`grid`): `SubView`\<`T`\>

#### Parameters

##### grid

[`Grid3D`](Grid3D.md)\<`T`\>

#### Returns

`SubView`\<`T`\>

## Properties

### grid

> **grid**: [`Grid3D`](Grid3D.md)\<`T`\>

***

### element\_set

> **element\_set**: `Set`\<`number`\>

## Accessors

### size

#### Get Signature

> **get** **size**(): `number`

##### Returns

`number`

## Methods

### add()

> **add**(`idx`): `void`

#### Parameters

##### idx

`number`

#### Returns

`void`

***

### set()

> **set**(`gl`): `void`

#### Parameters

##### gl

[`GridLens`](GridLens.md)\<`T`\>

#### Returns

`void`

***

### delete()

> **delete**(`gl`): `void`

#### Parameters

##### gl

[`GridLens`](GridLens.md)\<`T`\>

#### Returns

`void`

***

### has()

> **has**(`gl`): `boolean`

#### Parameters

##### gl

[`GridLens`](GridLens.md)\<`T`\>

#### Returns

`boolean`

***

### hasIndex()

> **hasIndex**(`x`, `y`, `z?`): `boolean`

#### Parameters

##### x

`number`

##### y

`number`

##### z?

`number` = `0`

#### Returns

`boolean`

***

### get()

> **get**(`x`, `y`, `z?`): [`GridLens`](GridLens.md)\<`T`\> \| `null`

#### Parameters

##### x

`number`

##### y

`number`

##### z?

`number` = `0`

#### Returns

[`GridLens`](GridLens.md)\<`T`\> \| `null`

***

### clone()

> **clone**(): `SubView`\<`T`\>

#### Returns

`SubView`\<`T`\>

***

### clear()

> **clear**(): `SubView`\<`T`\>

#### Returns

`SubView`\<`T`\>

***

### isEmpty()

> **isEmpty**(): `boolean`

#### Returns

`boolean`

***

### insertGrid()

> **insertGrid**(`g`): `SubView`\<`T`\>

#### Parameters

##### g

[`SubGrid`](SubGrid.md)\<`T`\>

#### Returns

`SubView`\<`T`\>

***

### removeGrid()

> **removeGrid**(`g`): `SubView`\<`T`\>

#### Parameters

##### g

[`SubGrid`](SubGrid.md)\<`T`\>

#### Returns

`SubView`\<`T`\>

***

### forEachElement()

> **forEachElement**(`f`): `SubView`\<`T`\>

#### Parameters

##### f

(`e`) => `void`

#### Returns

`SubView`\<`T`\>

***

### withOwner()

> **withOwner**(`g`): `SubView`\<`T`\>

Returns the GridView with the given GridType as it's parent.

#### Parameters

##### g

[`Grid3D`](Grid3D.md)\<`T`\>

#### Returns

`SubView`\<`T`\>

***

### translate()

> **translate**(`x`, `y`, `z?`): `SubView`\<`T`\>

#### Parameters

##### x

`number`

##### y

`number`

##### z?

`number` = `0`

#### Returns

`SubView`\<`T`\>

***

### union()

> **union**(`inn`): `SubView`\<`T`\>

#### Parameters

##### inn

`SubView`\<`T`\>

#### Returns

`SubView`\<`T`\>

***

### intersection()

> **intersection**(`inn`): `SubView`\<`T`\>

#### Parameters

##### inn

`SubView`\<`T`\>

#### Returns

`SubView`\<`T`\>

***

### difference()

> **difference**(`inn`): `SubView`\<`T`\>

#### Parameters

##### inn

`SubView`\<`T`\>

#### Returns

`SubView`\<`T`\>

***

### isDisjointFrom()

> **isDisjointFrom**(`inn`): `boolean`

#### Parameters

##### inn

`SubView`\<`T`\>

#### Returns

`boolean`

***

### isSubsetOf()

> **isSubsetOf**(`inn`): `boolean`

#### Parameters

##### inn

`SubView`\<`T`\>

#### Returns

`boolean`

***

### isSupersetOf()

> **isSupersetOf**(`inn`): `boolean`

#### Parameters

##### inn

`SubView`\<`T`\>

#### Returns

`boolean`

***

### symmetricDifference()

> **symmetricDifference**(`inn`): `SubView`\<`T`\>

#### Parameters

##### inn

`SubView`\<`T`\>

#### Returns

`SubView`\<`T`\>

***

### centerPoint()

> **centerPoint**(): [`Point3`](../../Math/classes/Point3.md)

Represents the center point of the subview indexes. It is based
on the mean average of each coordinate axis.

#### Returns

[`Point3`](../../Math/classes/Point3.md)

***

### toBBox3()

> **toBBox3**(): [`BBox3`](../../Math/classes/BBox3.md)

#### Returns

[`BBox3`](../../Math/classes/BBox3.md)

***

### fitsChunk()

> **fitsChunk**(`x`, `y`, `z`, `width`, `height`, `depth`): `boolean`

#### Parameters

##### x

`number`

##### y

`number`

##### z

`number`

##### width

`number`

##### height

`number`

##### depth

`number`

#### Returns

`boolean`

***

### findChunk()

> **findChunk**(`width`, `height`, `depth?`): [`SubGrid`](SubGrid.md)\<`T`\> \| `null`

#### Parameters

##### width

`number`

##### height

`number`

##### depth?

`number` = `1`

#### Returns

[`SubGrid`](SubGrid.md)\<`T`\> \| `null`

***

### chunks()

> **chunks**(`opts?`): [`SubGrid`](SubGrid.md)\<`T`\>[]

TODO: Come up with a better 2d/3d bin-packing algorithm.
Will return an array of SubGrids that fit within the SubView of elements.

Defining the width, height or depth determines the constraints
for how wide, long and tall the SubGrids can be. Unconstrained
dimensions will attempt to fit the biggest possible SubGrids to
populate the SubView.

Notes:

- For example, `sv.chunks({ width: 1 })` would return strips of
  SubGrids that have a width of 1, and varying unconstrained
maxima heights and maxima depths. It will attempt to create
  the fewest number of subgrids to fill the subview within the
  given constraints.

#### Parameters

##### opts?

###### width?

`number`

###### height?

`number`

###### depth?

`number`

#### Returns

[`SubGrid`](SubGrid.md)\<`T`\>[]

***

### inflateElement()

> **inflateElement**(`elem`): [`SubGrid`](SubGrid.md)\<`T`\>

Will create a SubGrid that populates the biggest area around
`elem`, where `elem` is an element within the subview providing
initial placement.

#### Parameters

##### elem

[`GridLens`](GridLens.md)\<`T`\>

#### Returns

[`SubGrid`](SubGrid.md)\<`T`\>

***

### maxRects()

> **maxRects**(): [`SubGrid`](SubGrid.md)\<`T`\>[]

MaxRect Implementation. Faster Bin-Packing.

#### Returns

[`SubGrid`](SubGrid.md)\<`T`\>[]
