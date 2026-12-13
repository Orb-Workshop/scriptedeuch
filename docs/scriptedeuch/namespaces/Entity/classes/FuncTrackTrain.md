[scriptedeuch](../../../../README.md) / [Entity](../README.md) / FuncTrackTrain

# FuncTrackTrain

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`BaseModelEntity`](BaseModelEntity.md)

## Constructors

### Constructor

> **new FuncTrackTrain**(`entity`): `FuncTrackTrain`

#### Parameters

##### entity

`Entity`

#### Returns

`FuncTrackTrain`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`constructor`](BaseModelEntity.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `FuncTrackTrain`

#### Parameters

##### e

`Entity`

#### Returns

`FuncTrackTrain`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`From`](BaseModelEntity.md#from)

***

### Find()

> `static` **Find**(`r`): `FuncTrackTrain`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`FuncTrackTrain`

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`Find`](BaseModelEntity.md#find)

***

### FindAll()

> `static` **FindAll**(`r`): `FuncTrackTrain`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`FuncTrackTrain`[]

#### Overrides

[`BaseModelEntity`](BaseModelEntity.md).[`FindAll`](BaseModelEntity.md#findall)

***

### DisableShadows()

> **DisableShadows**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### EnableShadows()

> **EnableShadows**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetSpeed()

> **SetSpeed**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetMaxSpeed()

> **SetMaxSpeed**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetMoveDistanceFromEnd()

> **SetMoveDistanceFromEnd**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SetSpeedDir()

> **SetSpeedDir**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Stop()

> **Stop**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### StartForward()

> **StartForward**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### StartBackward()

> **StartBackward**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Resume()

> **Resume**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Reverse()

> **Reverse**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### Toggle()

> **Toggle**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### MoveToPathNode()

> **MoveToPathNode**(`value`, `opts?`): `void`

#### Parameters

##### value

`string`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### TeleportToPathNode()

> **TeleportToPathNode**(`value`, `opts?`): `void`

#### Parameters

##### value

`string`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### LockOrientation()

> **LockOrientation**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### UnlockOrientation()

> **UnlockOrientation**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### OnStart()

> **OnStart**(`callback`): `FuncTrackTrain`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncTrackTrain`

***

### OnNext()

> **OnNext**(`callback`): `FuncTrackTrain`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncTrackTrain`

***

### OnArrivedAtDestinationNode()

> **OnArrivedAtDestinationNode**(`callback`): `FuncTrackTrain`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncTrackTrain`

***

### OnKilled()

> **OnKilled**(`callback`): `FuncTrackTrain`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`FuncTrackTrain`
