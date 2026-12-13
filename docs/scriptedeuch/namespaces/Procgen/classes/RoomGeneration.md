[scriptedeuch](../../../../README.md) / [Procgen](../README.md) / RoomGeneration

# RoomGeneration\<T\>

## Type Parameters

### T

`T`

## Constructors

### Constructor

> **new RoomGeneration**\<`T`\>(`grid`, `srng`): `RoomGeneration`\<`T`\>

#### Parameters

##### grid

[`GridType`](../../Grid/interfaces/GridType.md)\<`T`\>

##### srng

[`SeededRandomNumberGenerator`](../../Random/classes/SeededRandomNumberGenerator.md)

#### Returns

`RoomGeneration`\<`T`\>

## Properties

### grid

> **grid**: [`GridType`](../../Grid/interfaces/GridType.md)\<`T`\>

***

### srng

> **srng**: [`SeededRandomNumberGenerator`](../../Random/classes/SeededRandomNumberGenerator.md)

***

### placed\_rooms

> **placed\_rooms**: [`SubGrid`](../../Grid/classes/SubGrid.md)\<`T`\>[] = `[]`

## Methods

### generateRoom()

> **generateRoom**(`opts`): [`SubGrid`](../../Grid/classes/SubGrid.md)\<`T`\> \| `null`

#### Parameters

##### opts

###### width?

`number`

###### height?

`number`

###### depth?

`number`

#### Returns

[`SubGrid`](../../Grid/classes/SubGrid.md)\<`T`\> \| `null`
