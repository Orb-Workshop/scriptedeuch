[scriptedeuch](../../../../README.md) / [Base](../README.md) / Actor

# Actor

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extended by

- [`ThinkTask`](ThinkTask.md)
- [`MessageTask`](MessageTask.md)
- [`Explosion`](../../Actor/classes/Explosion.md)
- [`PlayerInvincibility`](../../Actor/classes/PlayerInvincibility.md)
- [`PlayerMount`](../../Actor/classes/PlayerMount.md)
- [`Projectile`](../../Actor/classes/Projectile.md)
- [`Listener`](../../Event/classes/Listener.md)

## Implements

- `ActorInterface`

## Constructors

### Constructor

> **new Actor**(`actor_pool_name?`): `Actor`

#### Parameters

##### actor\_pool\_name?

`string` = `DEFAULT_ACTOR_POOL_NAME`

#### Returns

`Actor`

## Methods

### SendMessage()

> `static` **SendMessage**(`tag`, `data?`, `actor_pool_name?`): `void`

Send messages to other actors in the actor pool.

#### Parameters

##### tag

`string`

##### data?

`any` = `null`

##### actor\_pool\_name?

`string` = `DEFAULT_ACTOR_POOL_NAME`

#### Returns

`void`

***

### SetTickInterval()

> **SetTickInterval**(`i`): `void`

Set the Tick Interval of the system. Expressed in Seconds.

#### Parameters

##### i

`number`

#### Returns

`void`

***

### SetTick()

> **SetTick**(`i`): `void`

Set the Tick Interval of the system in terms of *tick rate*.

#### Parameters

##### i

`number`

#### Returns

`void`

***

### GetLifetime()

> **GetLifetime**(): `number`

How long the actor has been alive in seconds.

#### Returns

`number`

***

### GetDelta()

> **GetDelta**(): `number`

Delta Since last think time.

#### Returns

`number`

***

### MakeDirty()

> **MakeDirty**(): `void`

Mark the Actor for removal from the actor pool.

#### Returns

`void`

***

### Remove()

> **Remove**(): `void`

Same as `this.MakeDirty()`.

#### Returns

`void`

***

### IsDirty()

> **IsDirty**(): `boolean`

Determine if the Actor is marked for removal.

#### Returns

`boolean`

#### Implementation of

`ActorInterface.IsDirty`

***

### MaybeThink()

> **MaybeThink**(): `void`

Performs `this.Think()` if it is past a certain interval

#### Returns

`void`

#### Implementation of

`ActorInterface.MaybeThink`

***

### Dispose()

> **Dispose**(): `void`

Override Interface Method. Called after an actor has been made dirty,
and has been removed from the actor pool

#### Returns

`void`

#### Implementation of

`ActorInterface.Dispose`

***

### ReceiveMessage()

> **ReceiveMessage**(`_tag`, `_data`): `void`

Override Interface Method. React to messages sent by other
actors in the actor pool.

Note: `Event.Listener` and `Event.Sender` with tags are
preferred over this method.

#### Parameters

##### \_tag

`string`

##### \_data

`any`

#### Returns

`void`

#### Implementation of

`ActorInterface.ReceiveMessage`

***

### Think()

> **Think**(): `void`

Override Method. Is called at the `think_interval`.

#### Returns

`void`
