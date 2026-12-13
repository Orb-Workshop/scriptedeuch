[scriptedeuch](../README.md) / Mount

# Mount

Main Mounter for Base.System and Base.Actor. 'Mounts' onto the
`point_script` instance event callbacks, with each `Base.System`
and `Base.Actor`.

## Properties

### \_instance

> `static` **\_instance**: `Mount`

Singleton Instance

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `Mount`

Singleton Getter

##### Returns

`Mount`

## Methods

### Register()

> `static` **Register**(`name`, `system`): [`System`](../scriptedeuch/namespaces/Base/classes/System.md)

Register a `Base.System`

#### Parameters

##### name

`string`

##### system

[`System`](../scriptedeuch/namespaces/Base/classes/System.md)

#### Returns

[`System`](../scriptedeuch/namespaces/Base/classes/System.md)

***

### Unregister()

> `static` **Unregister**(`name`): `void`

Unregister a `Base.System`

#### Parameters

##### name

`string`

#### Returns

`void`

***

### HasSystem()

> `static` **HasSystem**(`name`): `boolean`

#### Parameters

##### name

`string`

#### Returns

`boolean`

`true`, if system registered as `name` exists.

***

### GetSystem()

> `static` **GetSystem**(`name`): [`System`](../scriptedeuch/namespaces/Base/classes/System.md) \| `null`

#### Parameters

##### name

`string`

#### Returns

[`System`](../scriptedeuch/namespaces/Base/classes/System.md) \| `null`

`Base.System` registered as `name`, or `null`

***

### \_startSystems()

> **\_startSystems**(): `void`

Enable All Registered Systems

#### Returns

`void`

***

### \_stopSystems()

> **\_stopSystems**(): `void`

Disable All Registered Systems

#### Returns

`void`

***

### Start()

> `static` **Start**(): `void`

Start Enabled Systems

#### Returns

`void`

***

### Stop()

> `static` **Stop**(): `void`

Stop and Disable all Systems

#### Returns

`void`

***

### Enable()

> `static` **Enable**(`name`): `boolean`

Enable Registered System with `name`.

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### Disable()

> `static` **Disable**(`name`): `boolean`

Disable Registered System with `name`.

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### List()

> `static` **List**(): `string`[]

List all Systems

#### Returns

`string`[]

A list of registered system names.
