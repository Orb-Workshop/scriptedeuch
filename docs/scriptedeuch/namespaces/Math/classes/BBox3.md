[scriptedeuch](../../../../README.md) / [Math](../README.md) / BBox3

# BBox3

## Constructors

### Constructor

> **new BBox3**(`x?`, `y?`, `z?`, `w?`, `h?`, `d?`): `BBox3`

#### Parameters

##### x?

`number` = `0`

##### y?

`number` = `0`

##### z?

`number` = `0`

##### w?

`number` = `0`

##### h?

`number` = `0`

##### d?

`number` = `0`

#### Returns

`BBox3`

## Properties

### x

> **x**: `number`

***

### y

> **y**: `number`

***

### z

> **z**: `number`

***

### w

> **w**: `number`

***

### h

> **h**: `number`

***

### d

> **d**: `number`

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

***

### z\_min

#### Get Signature

> **get** **z\_min**(): `number`

##### Returns

`number`

***

### z\_max

#### Get Signature

> **get** **z\_max**(): `number`

##### Returns

`number`

## Methods

### From()

> `static` **From**(`obj?`): `BBox3`

#### Parameters

##### obj?

###### x?

`number`

###### y?

`number`

###### z?

`number`

###### w?

`number`

###### h?

`number`

###### d?

`number`

#### Returns

`BBox3`

***

### center()

> **center**(): [`Point3`](Point3.md)

#### Returns

[`Point3`](Point3.md)

***

### scale()

> **scale**(`x`, `y?`, `z?`): `BBox3`

Scale the BBox3 to `x`, `y`, `z`.

#### Parameters

##### x

`number`

##### y?

`number`

##### z?

`number`

#### Returns

`BBox3`

***

### checkIntersection()

> **checkIntersection**(`bbox`): `boolean`

#### Parameters

##### bbox

`BBox3`

#### Returns

`boolean`

***

### checkInside()

> **checkInside**(`ibbox`): `boolean`

#### Parameters

##### ibbox

`BBox3`

#### Returns

`boolean`

***

### expand()

> **expand**(`xw`, `yh?`, `zd?`): `BBox3`

#### Parameters

##### xw

`number`

##### yh?

`number`

##### zd?

`number`

#### Returns

`BBox3`

***

### contract()

> **contract**(`xw`, `yh?`, `zd?`): `BBox3`

#### Parameters

##### xw

`number`

##### yh?

`number`

##### zd?

`number`

#### Returns

`BBox3`

***

### translate()

> **translate**(`x`, `y`, `z`): `BBox3`

#### Parameters

##### x

`number`

##### y

`number`

##### z

`number`

#### Returns

`BBox3`

***

### extendLeft()

> **extendLeft**(`amt`): `BBox3`

#### Parameters

##### amt

`number`

#### Returns

`BBox3`

***

### extendRight()

> **extendRight**(`amt`): `BBox3`

#### Parameters

##### amt

`number`

#### Returns

`BBox3`

***

### extendUp()

> **extendUp**(`amt`): `BBox3`

#### Parameters

##### amt

`number`

#### Returns

`BBox3`

***

### extendDown()

> **extendDown**(`amt`): `BBox3`

#### Parameters

##### amt

`number`

#### Returns

`BBox3`

***

### extendTop()

> **extendTop**(`amt`): `BBox3`

#### Parameters

##### amt

`number`

#### Returns

`BBox3`

***

### extendBottom()

> **extendBottom**(`amt`): `BBox3`

#### Parameters

##### amt

`number`

#### Returns

`BBox3`
