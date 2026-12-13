[scriptedeuch](../../../../README.md) / [Procgen](../README.md) / PathCrawler

# PathCrawler\<T\>

## Type Parameters

### T

`T`

## Constructors

### Constructor

> **new PathCrawler**\<`T`\>(`grid`, `srng`): `PathCrawler`\<`T`\>

#### Parameters

##### grid

[`GridType`](../../Grid/interfaces/GridType.md)\<`T`\>

##### srng

[`SeededRandomNumberGenerator`](../../Random/classes/SeededRandomNumberGenerator.md)

#### Returns

`PathCrawler`\<`T`\>

## Properties

### grid

> **grid**: [`GridType`](../../Grid/interfaces/GridType.md)\<`T`\>

***

### srng

> **srng**: [`SeededRandomNumberGenerator`](../../Random/classes/SeededRandomNumberGenerator.md)

***

### default\_distribution

> `static` **default\_distribution**: \{ `top`: `number`; `bottom`: `number`; `left`: `number`; `right`: `number`; `up`: `number`; `down`: `number`; \}

#### top

> **top**: `number` = `1`

#### bottom

> **bottom**: `number` = `1`

#### left

> **left**: `number` = `1`

#### right

> **right**: `number` = `1`

#### up

> **up**: `number` = `1`

#### down

> **down**: `number` = `1`

***

### steps

> **steps**: `number` = `10`

***

### starting\_point

> **starting\_point**: [`GridLens`](../../Grid/classes/GridLens.md)\<`T`\> \| `null` = `null`

***

### distribution

> **distribution**: `any`

## Methods

### crawl()

> **crawl**(`opts?`): [`GridLens`](../../Grid/classes/GridLens.md)\<`T`\>[]

#### Parameters

##### opts?

###### steps?

`number`

###### starting_point?

[`GridLens`](../../Grid/classes/GridLens.md)\<`T`\> \| `null`

###### distribution?

`any`

#### Returns

[`GridLens`](../../Grid/classes/GridLens.md)\<`T`\>[]
