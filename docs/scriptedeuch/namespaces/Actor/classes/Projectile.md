[scriptedeuch](../../../../README.md) / [Actor](../README.md) / Projectile

# Projectile

An Actor that controls the spawning and collision of a `prop_physics_multiplayer`.

## Example

```ts
import { Mount, Base } from "scriptedeuch";
class GlockShot extends Base.System {
    constructor() {
        super();
    }

    override OnGunFire(event) {
        const weapon_base = event.weapon;
        const class_name = weapon_base?.GetClassName();
        if (class_name !== "weapon_glock") return;
        let projectile = Actor.Projectile.FromWeapon(weapon_base, {
            damage: 150,
            speed: 10_000,
            disable_gravity: true,
            collision_radius: 10.0,
            remove_on_collision: true,
        }).Fire();
    }
}
Mount.Register("GlockShot", new GlockShot());
Mount.Start();
```

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`Actor`](../../Base/classes/Actor.md)

## Constructors

### Constructor

> **new Projectile**(`__namedParameters?`): `Projectile`

#### Parameters

##### \_\_namedParameters?

###### position?

[`Vector3`](../../Math/classes/Vector3.md) = `Math.Vector3.Zero`

###### rotation?

[`QAngle`](../../Math/classes/QAngle.md) = `Math.QAngle.Zero`

###### velocity?

[`Vector3`](../../Math/classes/Vector3.md) = `Math.Vector3.Zero`

###### template?

`PointTemplate` = `...`

###### collision_radius?

`number` = `1.0`

###### weapon?

`CSWeaponBase` \| `null` = `null`

###### owner?

`CSPlayerPawn` \| `null` = `null`

###### fizzle_delay?

`number` = `5`

###### damage?

`number` = `20`

###### damage_type?

`number` = `1`

###### ignore_players?

`boolean` = `false`

###### remove_on_collision?

`boolean` = `false`

###### disable_gravity?

`boolean` = `false`

#### Returns

`Projectile`

#### Overrides

[`Actor`](../../Base/classes/Actor.md).[`constructor`](../../Base/classes/Actor.md#constructor)

## Properties

### name

> **name**: `string`

***

### state

> **state**: `ProjectileState` = `ProjectileState.IDLE`

***

### initial\_position

> **initial\_position**: [`Vector3`](../../Math/classes/Vector3.md)

***

### last\_position

> **last\_position**: [`Vector3`](../../Math/classes/Vector3.md)

***

### initial\_rotation

> **initial\_rotation**: [`QAngle`](../../Math/classes/QAngle.md)

***

### initial\_velocity

> **initial\_velocity**: [`Vector3`](../../Math/classes/Vector3.md)

***

### template

> **template**: `PointTemplate`

***

### entity

> **entity**: `Entity`

***

### entity\_children

> **entity\_children**: `Entity`[] = `[]`

***

### collision\_radius

> **collision\_radius**: `number`

***

### weapon

> **weapon**: `CSWeaponBase` \| `null`

***

### owner

> **owner**: `CSPlayerPawn` \| `null`

***

### fizzle\_delay

> **fizzle\_delay**: `number`

***

### damage

> **damage**: `number`

***

### damage\_type

> **damage\_type**: `number`

***

### ignore\_players

> **ignore\_players**: `boolean`

***

### remove\_on\_collision

> **remove\_on\_collision**: `boolean`

***

### disable\_gravity

> **disable\_gravity**: `boolean`

## Methods

### FromWeapon()

> `static` **FromWeapon**(`weapon_base`, `__namedParameters`): `Projectile`

Create an instance of Projectile based on a firing `weapon_base` entity in-game.

Note:

- This is useful for connecting to `Base.System.OnGunFire({ weapon })`.

#### Parameters

##### weapon\_base

`CSWeaponBase`

##### \_\_namedParameters

###### template?

`PointTemplate` = `...`

###### forward_distance?

`number` = `100.`

###### offset?

[`Vector3`](../../Math/classes/Vector3.md) = `Math.Vector3.Zero`

###### speed?

`number` = `1000`

#### Returns

`Projectile`

***

### Fire()

> **Fire**(): `Projectile`

Fire the Projectile, changing it to the 'fired' state.

#### Returns

`Projectile`

itself.

***

### CheckCollision()

> **CheckCollision**(): `void`

Check the collision per tick.

#### Returns

`void`

***

### HandleCollision()

> **HandleCollision**(`trace`): `void`

Handles the collision itself, where `trace` is the collision.

#### Parameters

##### trace

`TraceResult`

#### Returns

`void`

***

### Remove()

> **Remove**(): `void`

Same as `this.MakeDirty()`.

#### Returns

`void`

#### Overrides

[`Actor`](../../Base/classes/Actor.md).[`Remove`](../../Base/classes/Actor.md#remove)

***

### Think()

> **Think**(): `void`

Override Method. Is called at the `think_interval`.

#### Returns

`void`

#### Overrides

[`Actor`](../../Base/classes/Actor.md).[`Think`](../../Base/classes/Actor.md#think)

***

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

### Dispose()

> **Dispose**(): `void`

Override Interface Method. Called after an actor has been made dirty,
and has been removed from the actor pool

#### Returns

`void`

#### Overrides

[`Actor`](../../Base/classes/Actor.md).[`Dispose`](../../Base/classes/Actor.md#dispose)
