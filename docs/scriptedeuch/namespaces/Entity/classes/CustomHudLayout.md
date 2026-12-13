[scriptedeuch](../../../../README.md) / [Entity](../README.md) / CustomHudLayout

# CustomHudLayout

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`EntityHelper`](EntityHelper.md)

## Constructors

### Constructor

> **new CustomHudLayout**(`entity`): `CustomHudLayout`

#### Parameters

##### entity

`Entity`

#### Returns

`CustomHudLayout`

#### Overrides

[`EntityHelper`](EntityHelper.md).[`constructor`](EntityHelper.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `CustomHudLayout`

#### Parameters

##### e

`Entity`

#### Returns

`CustomHudLayout`

***

### Find()

> `static` **Find**(`r`): `CustomHudLayout`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`CustomHudLayout`

***

### FindAll()

> `static` **FindAll**(`r`): `CustomHudLayout`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`CustomHudLayout`[]

***

### SetHasClass()

> **SetHasClass**(`panelId`, `className`, `hasClass?`): `void`

#### Parameters

##### panelId

`string`

##### className

`string`

##### hasClass?

`boolean`

#### Returns

`void`

***

### SetHasClassForPlayer()

> **SetHasClassForPlayer**(`playerSlot`, `panelId`, `className`, `hasClass?`): `void`

#### Parameters

##### playerSlot

`number`

##### panelId

`string`

##### className

`string`

##### hasClass?

`boolean`

#### Returns

`void`

***

### SetDialogVariableString()

> **SetDialogVariableString**(`panelId`, `variableName`, `value`): `void`

#### Parameters

##### panelId

`string`

##### variableName

`string`

##### value

`string`

#### Returns

`void`

***

### SetDialogVariableStringForPlayer()

> **SetDialogVariableStringForPlayer**(`playerSlot`, `panelId`, `variableName`, `value`): `void`

#### Parameters

##### playerSlot

`number`

##### panelId

`string`

##### variableName

`string`

##### value

`string`

#### Returns

`void`

***

### SetInputCaptureEnabled()

> **SetInputCaptureEnabled**(`playerSlot`, `enabled`): `void`

#### Parameters

##### playerSlot

`number`

##### enabled

`boolean`

#### Returns

`void`

***

### IsInputCaptureEnabled()

> **IsInputCaptureEnabled**(`playerSlot`): `boolean`

#### Parameters

##### playerSlot

`number`

#### Returns

`boolean`
