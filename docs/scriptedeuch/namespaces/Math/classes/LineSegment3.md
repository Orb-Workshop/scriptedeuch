[scriptedeuch](../../../../README.md) / [Math](../README.md) / LineSegment3

# LineSegment3

## Constructors

### Constructor

> **new LineSegment3**(`point_a`, `point_b`): `LineSegment3`

#### Parameters

##### point\_a

[`Point3`](Point3.md)

##### point\_b

[`Point3`](Point3.md)

#### Returns

`LineSegment3`

## Properties

### a

> **a**: [`Point3`](Point3.md)

***

### b

> **b**: [`Point3`](Point3.md)

## Methods

### midpoint()

> **midpoint**(): [`Point3`](Point3.md)

#### Returns

[`Point3`](Point3.md)

***

### distance()

> **distance**(): `number`

#### Returns

`number`

***

### direction()

> **direction**(): [`Vector3`](Vector3.md)

#### Returns

[`Vector3`](Vector3.md)

A unit/direction vector from point `this.a` to `this.b`.

***

### getNormalizedPoint()

> **getNormalizedPoint**(`norm`): [`Point3`](Point3.md)

#### Parameters

##### norm

`number`

#### Returns

[`Point3`](Point3.md)

A Point between `this.a` and `this.b` based on a normalized value
between 0.0 and 1.0
ex. norm = 0. --> `return this.a`
    norm = 1. --> `return this.b`
