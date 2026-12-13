[scriptedeuch](../../../../README.md) / [Entity](../README.md) / BaseModelEntity

# BaseModelEntity

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`EntityHelper`](EntityHelper.md)

### Extended by

- [`FuncBreakable`](FuncBreakable.md)
- [`FuncButton`](FuncButton.md)
- [`FuncMoveLinear`](FuncMoveLinear.md)
- [`FuncTrackTrain`](FuncTrackTrain.md)
- [`PathTrack`](PathTrack.md)

## Constructors

### Constructor

> **new BaseModelEntity**(`entity`): `BaseModelEntity`

#### Parameters

##### entity

`Entity`

#### Returns

`BaseModelEntity`

#### Overrides

[`EntityHelper`](EntityHelper.md).[`constructor`](EntityHelper.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `BaseModelEntity`

#### Parameters

##### e

`Entity`

#### Returns

`BaseModelEntity`

***

### Find()

> `static` **Find**(`r`): `BaseModelEntity`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`BaseModelEntity`

***

### FindAll()

> `static` **FindAll**(`r`): `BaseModelEntity`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`BaseModelEntity`[]

***

### SetModel()

> **SetModel**(`s`): `void`

#### Parameters

##### s

`string`

#### Returns

`void`

***

### GetModelName()

> **GetModelName**(): `string`

#### Returns

`string`

***

### SetModelScale()

> **SetModelScale**(`s`): `void`

#### Parameters

##### s

`number`

#### Returns

`void`

***

### GetModelScale()

> **GetModelScale**(): `number`

#### Returns

`number`

***

### SetColor()

> **SetColor**(`c`): `void`

#### Parameters

##### c

`Color`

#### Returns

`void`

***

### GetColor()

> **GetColor**(): `Color`

#### Returns

`Color`

***

### Glow()

> **Glow**(`color?`): `void`

#### Parameters

##### color?

`Color`

#### Returns

`void`

***

### Unglow()

> **Unglow**(): `void`

#### Returns

`void`

***

### IsGlowing()

> **IsGlowing**(): `boolean`

#### Returns

`boolean`
