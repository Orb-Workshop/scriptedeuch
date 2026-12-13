[scriptedeuch](../../../../README.md) / [Event](../README.md) / Listener

# Listener

Similar to Base.MessageTask, except it processes an event structure.

Notes:

- listeners used within actors or systems should call
  `Listener.Remove()` when they themselves are being removed.
  The best place to do this is within `Base.Actor.Dispose()` for actors,
  or for non-preserved entities within systems, within `Base.System.OnRoundEnd`.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`Actor`](../../Base/classes/Actor.md)

## Constructors

### Constructor

> **new Listener**(`tag`): `Listener`

#### Parameters

##### tag

`string`

#### Returns

`Listener`

#### Overrides

[`Actor`](../../Base/classes/Actor.md).[`constructor`](../../Base/classes/Actor.md#constructor)

## Methods

### ReceiveMessage()

> **ReceiveMessage**(`tag`, `data`): `void`

Override Interface Method. React to messages sent by other
actors in the actor pool.

Note: `Event.Listener` and `Event.Sender` with tags are
preferred over this method.

#### Parameters

##### tag

`string`

##### data

`any`

#### Returns

`void`

#### Overrides

[`Actor`](../../Base/classes/Actor.md).[`ReceiveMessage`](../../Base/classes/Actor.md#receivemessage)

***

### On()

> **On**(`event_name`, `event_callback`): `Listener`

#### Parameters

##### event\_name

`string`

##### event\_callback

`Callback`

#### Returns

`Listener`
