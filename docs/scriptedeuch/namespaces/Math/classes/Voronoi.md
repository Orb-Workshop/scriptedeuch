[scriptedeuch](../../../../README.md) / [Math](../README.md) / Voronoi

# Voronoi

Adapter for use with scriptedeuch

## Example

```ts
let v = new Voronoi();
v.compute([new Point2(24, 24),
           new Point2(12, 12)]);
```

## Constructors

### Constructor

> **new Voronoi**(`options?`): `Voronoi`

#### Parameters

##### options?

###### bbox?

`VoronoiBBox`

#### Returns

`Voronoi`

## Properties

### bbox\_default

> `static` **bbox\_default**: `VoronoiBBox`

## Methods

### compute()

> **compute**(`point_array`): `void`

Compute the points within the previously designated `this.bbox`.

#### Parameters

##### point\_array

[`Point2`](Point2.md)[]

#### Returns

`void`

***

### isComputed()

> **isComputed**(): `boolean`

Returns whether a computation has finished.

#### Returns

`boolean`

***

### getRawDiagram()

> **getRawDiagram**(): `any`

Get the raw RhillVoronoi diagram

#### Returns

`any`

***

### getCompleteEdges()

> **getCompleteEdges**(): `EdgeResult`[] \| `null`

Returns the complete edges of a computed voronoi diagram

#### Returns

`EdgeResult`[] \| `null`

***

### getEquidistantPoints()

> **getEquidistantPoints**(): [`Point2`](Point2.md)[]

Returns equidistant points from the computed Voronoi diagram

#### Returns

[`Point2`](Point2.md)[]
