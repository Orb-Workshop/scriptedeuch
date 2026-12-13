[scriptedeuch](../../../../README.md) / [Math](../README.md) / LineSegment2

# LineSegment2

## Constructors

### Constructor

> **new LineSegment2**(`point_a`, `point_b`): `LineSegment2`

#### Parameters

##### point\_a

[`Point2`](Point2.md)

##### point\_b

[`Point2`](Point2.md)

#### Returns

`LineSegment2`

## Properties

### a

> **a**: [`Point2`](Point2.md)

***

### b

> **b**: [`Point2`](Point2.md)

## Methods

### midpoint()

> **midpoint**(): [`Point2`](Point2.md)

#### Returns

[`Point2`](Point2.md)

***

### distance()

> **distance**(): `number`

#### Returns

`number`

***

### direction()

> **direction**(): [`Vector2`](Vector2.md)

#### Returns

[`Vector2`](Vector2.md)

A unit/direction vector from point `this.a` to `this.b`.

***

### getNormalizedPoint()

> **getNormalizedPoint**(`norm`): [`Point2`](Point2.md)

#### Parameters

##### norm

`number`

#### Returns

[`Point2`](Point2.md)

A Point between `this.a` and `this.b` based on a normalized value
between 0.0 and 1.0
ex. norm = 0. --> `return this.a`
    norm = 1. --> `return this.b`
