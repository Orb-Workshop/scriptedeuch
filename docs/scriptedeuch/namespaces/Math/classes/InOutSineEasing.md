[scriptedeuch](../../../../README.md) / [Math](../README.md) / InOutSineEasing

# InOutSineEasing

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- `default`

## Constructors

### Constructor

> **new InOutSineEasing**(`start`, `end`): `EaseInOutSine`

#### Parameters

##### start

`number`

##### end

`number`

#### Returns

`EaseInOutSine`

#### Overrides

`Easing.constructor`

## Methods

### Calculate()

> `protected` **Calculate**(`x`): `number`

Calculate the easing within the `this.start` and `this.end`
window. This method is extended to provide different easing
characteristics.

#### Parameters

##### x

`number`

#### Returns

`number`

A constant of `1`. Useless abstract easing!

#### Overrides

`Easing.Calculate`
