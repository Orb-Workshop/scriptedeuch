[scriptedeuch](../../../../README.md) / [Procgen](../README.md) / DiffusionLimitedAggregation

# DiffusionLimitedAggregation\<T\>

## Type Parameters

### T

`T` = `number`

## Constructors

### Constructor

> **new DiffusionLimitedAggregation**\<`T`\>(`grid`, `srng`): `DiffusionLimitedAggregation`\<`T`\>

#### Parameters

##### grid

[`GridType`](../../Grid/interfaces/GridType.md)\<`T`\>

##### srng

[`SeededRandomNumberGenerator`](../../Random/classes/SeededRandomNumberGenerator.md)

#### Returns

`DiffusionLimitedAggregation`\<`T`\>

## Properties

### grid

> **grid**: [`GridType`](../../Grid/interfaces/GridType.md)\<`T`\>

***

### srng

> **srng**: [`SeededRandomNumberGenerator`](../../Random/classes/SeededRandomNumberGenerator.md)

***

### cycles

> **cycles**: `number` = `DEFAULT_CYCLES`

***

### max\_aggregates

> **max\_aggregates**: `number` = `DEFAULT_MAX_AGGREGATES`

***

### fill\_value

> **fill\_value**: `T`

***

### filter\_whitelist

> **filter\_whitelist**: `T`[]

***

### seed\_point

> **seed\_point**: [`GridLens`](../../Grid/classes/GridLens.md)\<`T`\> \| `null` = `null`

***

### current\_aggregates

> **current\_aggregates**: [`GridLens`](../../Grid/classes/GridLens.md)\<`T`\>[] = `[]`

***

### particle

> **particle**: [`GridLens`](../../Grid/classes/GridLens.md)\<`T`\> \| `null` = `null`

## Methods

### process()

> **process**(`opts`): `void`

#### Parameters

##### opts

###### cycles?

`number`

###### max_aggregates?

`number`

###### fill_value?

`T`

###### filter_whitelist?

`T`[]

###### seed_point?

[`GridLens`](../../Grid/classes/GridLens.md)\<`T`\> \| `null`

#### Returns

`void`
