[scriptedeuch](../../../../README.md) / [Actor](../README.md) / PlayerInvincibility

# PlayerInvincibility

The `player_pawn` receives `duration` seconds of invincibility

## Example

```typescript
new PlayerInvincibility(player_pawn, {duration: 5.0}); // 5 Seconds
```

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`Actor`](../../Base/classes/Actor.md)

## Constructors

### Constructor

> **new PlayerInvincibility**(`player_pawn`, `__namedParameters`): `PlayerInvincibility`

#### Parameters

##### player\_pawn

`CSPlayerPawn`

##### \_\_namedParameters

###### duration?

`number` = `1.0`

#### Returns

`PlayerInvincibility`

#### Overrides

[`Actor`](../../Base/classes/Actor.md).[`constructor`](../../Base/classes/Actor.md#constructor)

## Properties

### Tag

> `static` **Tag**: `string` = `"PlayerInvincibilityTag"`

## Methods

### SendMessage()

> **SendMessage**(`event_name`, `event_data`): `void`

#### Parameters

##### event\_name

`string`

##### event\_data

`any`

#### Returns

`void`

***

### Think()

> **Think**(): `void`

Override Method. Is called at the `think_interval`.

#### Returns

`void`

#### Overrides

[`Actor`](../../Base/classes/Actor.md).[`Think`](../../Base/classes/Actor.md#think)

***

### Dispose()

> **Dispose**(): `void`

Override Interface Method. Called after an actor has been made dirty,
and has been removed from the actor pool

#### Returns

`void`

#### Overrides

[`Actor`](../../Base/classes/Actor.md).[`Dispose`](../../Base/classes/Actor.md#dispose)
