[scriptedeuch](../../../../README.md) / [Entity](../README.md) / PropPhysicsMultiplayer

# PropPhysicsMultiplayer

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`FuncBreakable`](FuncBreakable.md)

## Constructors

### Constructor

> **new PropPhysicsMultiplayer**(`entity`): `PropPhysicsMultiplayer`

#### Parameters

##### entity

`Entity`

#### Returns

`PropPhysicsMultiplayer`

#### Overrides

[`FuncBreakable`](FuncBreakable.md).[`constructor`](FuncBreakable.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `PropPhysicsMultiplayer`

#### Parameters

##### e

`Entity`

#### Returns

`PropPhysicsMultiplayer`

#### Overrides

[`FuncBreakable`](FuncBreakable.md).[`From`](FuncBreakable.md#from)

***

### Find()

> `static` **Find**(`r`): `PropPhysicsMultiplayer`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`PropPhysicsMultiplayer`

#### Overrides

[`FuncBreakable`](FuncBreakable.md).[`Find`](FuncBreakable.md#find)

***

### FindAll()

> `static` **FindAll**(`r`): `PropPhysicsMultiplayer`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`PropPhysicsMultiplayer`[]

#### Overrides

[`FuncBreakable`](FuncBreakable.md).[`FindAll`](FuncBreakable.md#findall)

***

### FollowEntity()

> **FollowEntity**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Skin()

> **Skin**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Sleep()

> **Sleep**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Wake()

> **Wake**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### EnableMotion()

> **EnableMotion**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### DisableMotion()

> **DisableMotion**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### EnableGravity()

> **EnableGravity**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### DisableGravity()

> **DisableGravity**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### EnableDamageForces()

> **EnableDamageForces**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### DisableDamageForces()

> **DisableDamageForces**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### EnableShadow()

> **EnableShadow**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### DisableShadow()

> **DisableShadow**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetBodyGroup()

> **SetBodyGroup**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### physdamagescale()

> **physdamagescale**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetRenderAttribute()

> **SetRenderAttribute**(`value`, `opts?`): `void`

#### Parameters

##### value

`string`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### ClearRenderAttribute()

> **ClearRenderAttribute**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### OnMotionEnabled()

> **OnMotionEnabled**(`callback`): `PropPhysicsMultiplayer`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PropPhysicsMultiplayer`

***

### OnTakeDamage()

> **OnTakeDamage**(`callback`): `PropPhysicsMultiplayer`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PropPhysicsMultiplayer`

***

### OnAwakened()

> **OnAwakened**(`callback`): `PropPhysicsMultiplayer`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PropPhysicsMultiplayer`

***

### OnPlayerUse()

> **OnPlayerUse**(`callback`): `PropPhysicsMultiplayer`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PropPhysicsMultiplayer`

***

### OnOutOfWorld()

> **OnOutOfWorld**(`callback`): `PropPhysicsMultiplayer`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PropPhysicsMultiplayer`
