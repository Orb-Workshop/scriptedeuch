[scriptedeuch](../../../../README.md) / [Math](../README.md) / QAngle

# QAngle

## Implements

- `QAngle`

## Constructors

### Constructor

> **new QAngle**(`pitch?`, `yaw?`, `roll?`): `QAngle`

#### Parameters

##### pitch?

`number` = `0`

##### yaw?

`number` = `0`

##### roll?

`number` = `0`

#### Returns

`QAngle`

## Properties

### pitch

> **pitch**: `number`

#### Implementation of

`QAngleType.pitch`

***

### yaw

> **yaw**: `number`

#### Implementation of

`QAngleType.yaw`

***

### roll

> **roll**: `number`

#### Implementation of

`QAngleType.roll`

***

### Zero

> `static` **Zero**: `QAngle`

## Methods

### Deg2Rad()

> `static` **Deg2Rad**(`deg`): `number`

#### Parameters

##### deg

`number`

#### Returns

`number`

***

### Create()

> `static` **Create**(`pitch?`, `yaw?`, `roll?`): `QAngle`

#### Parameters

##### pitch?

`number` = `0`

##### yaw?

`number` = `0`

##### roll?

`number` = `0`

#### Returns

`QAngle`

***

### From()

> `static` **From**(`__namedParameters`): `QAngle`

#### Parameters

##### \_\_namedParameters

`QAngle`

#### Returns

`QAngle`

***

### clone()

> **clone**(): `QAngle`

#### Returns

`QAngle`

***

### add()

> **add**(`a`): `QAngle`

#### Parameters

##### a

`QAngle`

#### Returns

`QAngle`

***

### sub()

> **sub**(`a`): `QAngle`

#### Parameters

##### a

`QAngle`

#### Returns

`QAngle`

***

### scale()

> **scale**(`s`): `QAngle`

#### Parameters

##### s

`number`

#### Returns

`QAngle`

***

### normalize()

> **normalize**(): `QAngle`

#### Returns

`QAngle`

***

### equals()

> **equals**(`a`): `boolean`

#### Parameters

##### a

`QAngle`

#### Returns

`boolean`

***

### direction()

> **direction**(): [`Vector3`](Vector3.md)

#### Returns

[`Vector3`](Vector3.md)
