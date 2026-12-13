[scriptedeuch](../../../../README.md) / [Math](../README.md) / Vector3

# Vector3

## Implements

- `Vector`

## Constructors

### Constructor

> **new Vector3**(`x`, `y`, `z`): `Vector3`

#### Parameters

##### x

`number`

##### y

`number`

##### z

`number`

#### Returns

`Vector3`

## Properties

### x

> **x**: `number`

#### Implementation of

`VectorType.x`

***

### y

> **y**: `number`

#### Implementation of

`VectorType.y`

***

### z

> **z**: `number`

#### Implementation of

`VectorType.z`

***

### Null

> `static` **Null**: `Vector3`

***

### Zero

> `static` **Zero**: `Vector3`

***

### X\_AXIS

> `static` **X\_AXIS**: `Vector3`

***

### Y\_AXIS

> `static` **Y\_AXIS**: `Vector3`

***

### Z\_AXIS

> `static` **Z\_AXIS**: `Vector3`

## Methods

### Create()

> `static` **Create**(`x?`, `y?`, `z?`): `Vector3`

Same as constructor

#### Parameters

##### x?

`number` = `0`

##### y?

`number` = `0`

##### z?

`number` = `0`

#### Returns

`Vector3`

***

### From()

> `static` **From**(`__namedParameters`): `Vector3`

Create Vector from CS Vector Interface

#### Parameters

##### \_\_namedParameters

`Vector`

#### Returns

`Vector3`

***

### add()

> **add**(`v`): `Vector3`

Add two vectors and return a new `Vector3`

#### Parameters

##### v

`Vector3`

#### Returns

`Vector3`

***

### sub()

> **sub**(`v`): `Vector3`

Subtract two vectors and return a new `Vector3`

#### Parameters

##### v

`Vector3`

#### Returns

`Vector3`

***

### scale()

> **scale**(`s`): `Vector3`

Return a scaled `Vector3`, scaled by `s`.

#### Parameters

##### s

`number`

#### Returns

`Vector3`

***

### dot()

> **dot**(`v`): `number`

Return dot product of this vector with `v`

#### Parameters

##### v

`Vector3`

#### Returns

`number`

***

### cross()

> **cross**(`v`): `Vector3`

#### Parameters

##### v

`Vector3`

#### Returns

`Vector3`

***

### magnitude()

> **magnitude**(): `number`

#### Returns

`number`

***

### normalize()

> **normalize**(): `Vector3`

Normalize and return a direction vector.

#### Returns

`Vector3`

***

### distance()

> **distance**(`v`): `number`

#### Parameters

##### v

`Vector3`

#### Returns

`number`

***

### equals()

> **equals**(`v`): `boolean`

#### Parameters

##### v

`Vector3`

#### Returns

`boolean`

***

### toString()

> **toString**(): `string`

Returns a string representation of an object.

#### Returns

`string`

***

### clamp()

> **clamp**(`v`): `Vector3`

#### Parameters

##### v

`number`

#### Returns

`Vector3`
