[scriptedeuch](../../../../README.md) / [Entity](../README.md) / PropDynamic

# PropDynamic

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`FuncBreakable`](FuncBreakable.md)

### Extended by

- [`PropDynamicOrnament`](PropDynamicOrnament.md)

## Constructors

### Constructor

> **new PropDynamic**(`entity`): `PropDynamic`

#### Parameters

##### entity

`Entity`

#### Returns

`PropDynamic`

#### Overrides

[`FuncBreakable`](FuncBreakable.md).[`constructor`](FuncBreakable.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `PropDynamic`

#### Parameters

##### e

`Entity`

#### Returns

`PropDynamic`

#### Overrides

[`FuncBreakable`](FuncBreakable.md).[`From`](FuncBreakable.md#from)

***

### Find()

> `static` **Find**(`r`): `PropDynamic`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`PropDynamic`

#### Overrides

[`FuncBreakable`](FuncBreakable.md).[`Find`](FuncBreakable.md#find)

***

### FindAll()

> `static` **FindAll**(`r`): `PropDynamic`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`PropDynamic`[]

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

### EnableCollision()

> **EnableCollision**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### DisableCollision()

> **DisableCollision**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetNavIgnore()

> **SetNavIgnore**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetAnimGraphParameter()

> **SetAnimGraphParameter**(`name`, `value`, `opts?`): `void`

#### Parameters

##### name

`string`

##### value

`any`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetRagdollProfile()

> **SetRagdollProfile**(`value`, `opts?`): `void`

#### Parameters

##### value

`string`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### TurnOn()

> **TurnOn**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### TurnOff()

> **TurnOff**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Enable()

> **Enable**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Disable()

> **Disable**(`opts?`): `void`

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

### SetAnimationLooping()

> **SetAnimationLooping**(`value`, `opts?`): `void`

#### Parameters

##### value

`string`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetAnimationNoResetLooping()

> **SetAnimationNoResetLooping**(`value`, `opts?`): `void`

#### Parameters

##### value

`string`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetIdleAnimationLooping()

> **SetIdleAnimationLooping**(`value`, `opts?`): `void`

#### Parameters

##### value

`string`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetAnimationNotLooping()

> **SetAnimationNotLooping**(`value`, `opts?`): `void`

#### Parameters

##### value

`string`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetAnimationNoResetNotLooping()

> **SetAnimationNoResetNotLooping**(`value`, `opts?`): `void`

#### Parameters

##### value

`string`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetIdleAnimationNotLooping()

> **SetIdleAnimationNotLooping**(`value`, `opts?`): `void`

#### Parameters

##### value

`string`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetPlaybackRate()

> **SetPlaybackRate**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### OnTakeDamage()

> **OnTakeDamage**(`callback`): `PropDynamic`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PropDynamic`

***

### OnHealthChanged()

> **OnHealthChanged**(`callback`): `PropDynamic`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PropDynamic`

#### Overrides

[`FuncBreakable`](FuncBreakable.md).[`OnHealthChanged`](FuncBreakable.md#onhealthchanged)

***

### OnAnimationBegun()

> **OnAnimationBegun**(`callback`): `PropDynamic`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PropDynamic`

***

### OnAnimationDone()

> **OnAnimationDone**(`callback`): `PropDynamic`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PropDynamic`

***

### OnAnimationReachedEnd()

> **OnAnimationReachedEnd**(`callback`): `PropDynamic`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PropDynamic`

***

### OnAnimationReachedStart()

> **OnAnimationReachedStart**(`callback`): `PropDynamic`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PropDynamic`

***

### OnAnimationLoopCycleDone()

> **OnAnimationLoopCycleDone**(`callback`): `PropDynamic`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PropDynamic`

***

### OnDestructibleHitGroupDamageLevelChanged()

> **OnDestructibleHitGroupDamageLevelChanged**(`callback`): `PropDynamic`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`PropDynamic`
