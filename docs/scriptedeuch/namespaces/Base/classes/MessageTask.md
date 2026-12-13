[scriptedeuch](../../../../README.md) / [Base](../README.md) / MessageTask

# MessageTask

Implementation of Actor as a message passage task, for sending and
receiving messages with actors.

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`Actor`](Actor.md)

## Constructors

### Constructor

> **new MessageTask**(`message_callback`, `tick_rate?`): `MessageTask`

#### Parameters

##### message\_callback

`MessageCallback`

##### tick\_rate?

`number` = `128.0`

#### Returns

`MessageTask`

#### Overrides

[`Actor`](Actor.md).[`constructor`](Actor.md#constructor)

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

[`Actor`](Actor.md).[`ReceiveMessage`](Actor.md#receivemessage)
