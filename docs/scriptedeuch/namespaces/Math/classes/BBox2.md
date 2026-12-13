[scriptedeuch](../../../../README.md) / [Math](../README.md) / BBox2

# BBox2

## Constructors

### Constructor

> **new BBox2**(`x?`, `y?`, `w?`, `h?`): `BBox2`

#### Parameters

##### x?

`number` = `0`

##### y?

`number` = `0`

##### w?

`number` = `0`

##### h?

`number` = `0`

#### Returns

`BBox2`

## Properties

### x

> **x**: `number`

***

### y

> **y**: `number`

***

### w

> **w**: `number`

***

### h

> **h**: `number`

## Accessors

### x\_min

#### Get Signature

> **get** **x\_min**(): `number`

##### Returns

`number`

***

### x\_max

#### Get Signature

> **get** **x\_max**(): `number`

##### Returns

`number`

***

### y\_min

#### Get Signature

> **get** **y\_min**(): `number`

##### Returns

`number`

***

### y\_max

#### Get Signature

> **get** **y\_max**(): `number`

##### Returns

`number`

## Methods

### center()

> **center**(): [`Point2`](Point2.md)

#### Returns

[`Point2`](Point2.md)

***

### checkIntersection()

> **checkIntersection**(`bbox`): `boolean`

#### Parameters

##### bbox

`BBox2`

#### Returns

`boolean`

***

### checkInside()

> **checkInside**(`ibbox`): `boolean`

#### Parameters

##### ibbox

`BBox2`

#### Returns

`boolean`

***

### expand()

> **expand**(`xw`, `yh?`): `BBox2`

#### Parameters

##### xw

`number`

##### yh?

`number`

#### Returns

`BBox2`

***

### contract()

> **contract**(`xw`, `yh?`): `BBox2`

#### Parameters

##### xw

`number`

##### yh?

`number`

#### Returns

`BBox2`

***

### translate()

> **translate**(`x`, `y`): `BBox2`

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`BBox2`

***

### extendLeft()

> **extendLeft**(`amt`): `BBox2`

#### Parameters

##### amt

`number`

#### Returns

`BBox2`

***

### extendRight()

> **extendRight**(`amt`): `BBox2`

#### Parameters

##### amt

`number`

#### Returns

`BBox2`

***

### extendUp()

> **extendUp**(`amt`): `BBox2`

#### Parameters

##### amt

`number`

#### Returns

`BBox2`

***

### extendDown()

> **extendDown**(`amt`): `BBox2`

#### Parameters

##### amt

`number`

#### Returns

`BBox2`
