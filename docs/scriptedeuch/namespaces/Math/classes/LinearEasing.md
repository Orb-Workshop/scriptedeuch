[scriptedeuch](../../../../README.md) / [Math](../README.md) / LinearEasing

# LinearEasing

Returns a value between 0.0 and 1.0. lerp.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- `default`

## Constructors

### Constructor

> **new LinearEasing**(`start?`, `end?`): `LinearEasing`

#### Parameters

##### start?

`number` = `0.0`

##### end?

`number` = `1.0`

#### Returns

`LinearEasing`

#### Overrides

`Easing.constructor`

## Methods

### Calculate()

> `protected` **Calculate**(`value`): `number`

Calculate linear easing between `this.start` and `this.end` domain.

#### Parameters

##### value

`number`

A normalized value between 0 and 1.

#### Returns

`number`

A value between 0.0 and 1.0.

#### Overrides

`Easing.Calculate`
