[scriptedeuch](../../../../README.md) / [Noise](../README.md) / SimplexNoise

# SimplexNoise

2D Simplex Noise

## Constructors

### Constructor

> **new SimplexNoise**(): `SimplexNoise`

#### Returns

`SimplexNoise`

## Properties

### grad3

> `static` **grad3**: `Grad`[]

***

### p

> `static` **p**: `number`[]

***

### perm

> `static` **perm**: `number`[]

***

### permMod12

> `static` **permMod12**: `number`[]

***

### F2

> `static` **F2**: `number`

***

### G2

> `static` **G2**: `number`

## Methods

### \_fill\_perm()

> `static` **\_fill\_perm**(): `number`[]

#### Returns

`number`[]

***

### \_fill\_permMod12()

> `static` **\_fill\_permMod12**(): `number`[]

#### Returns

`number`[]

***

### dot()

> `static` **dot**(`g`, `x`, `y`): `number`

#### Parameters

##### g

`Grad`

##### x

`number`

##### y

`number`

#### Returns

`number`

***

### noise()

> `static` **noise**(`xin`, `yin`): `number`

Main Static Method

#### Parameters

##### xin

`number`

##### yin

`number`

#### Returns

`number`
