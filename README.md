# scriptedeuch

*scriptedeuch is in beta and still considered experimental*

**scriptedeuch** is a Library and Framework to be used within CS2
  workshop maps. It is supposed to provide useful tools to ease
  development, and works in tandem with
  [bundledeuch](https://github.com/Orb-Workshop/bundledeuch) to
  quickly develop prototypes for inspiring game modes, custom weapons,
  and your heart's intent.

API Documentation: [here](docs/README.md)

## Quickstart

### I want my players to regenerate health like Torus.

```typescript
import { Mount, System } from "scriptedeuch";

Mount.Register("HealthRegen", new System.PlayerHealthRegeneration({
  regeneration_rate: 10.0,    // Health Per Second
  regeneration_delay: 5.0,    // Seconds
  max_health_recovery: 100.0, // 0-100
}));
Mount.Start();
```

### I want to change the default player models
```typescript
import { Mount, System } from "scriptedeuch";

Mount.Register("PlayerModelChanger", new System.PlayerModelChanger({
  point_script_targetname: "main.script",
  t_models: ["characters/models/tm_professional/tm_professional_varg.vmdl"],
  ct_models: ["characters/models/ctm_swat/ctm_swat_variante.vmdl"],
  t_colors: [{r: 255, g: 255, b: 255}],
  ct_colors: [{r: 255, g: 255, b: 255}],
});
Mount.Start();
```

### I want to double jump
```typescript
import { Mount, System } from "scriptedeuch";

Mount.Register("DoubleJump", new System.DoubleJump());
Mount.Start();
```

### I want to knife dash (right-clicking with knife results in a dash)
```typescript
import { Mount, System } from "scriptedeuch";

Mount.Register("KnifeDash", new System.KnifeDash());
Mount.Start();
```

### I want to track killing sprees, and play sounds to players

Note: `System.SoundEvent` requires the
`./maps/prefabs/scriptedeuch/scriptedeuch_root.vmap` prefab to be
imported into your map.

```typescript
import { Instance as CSS } from "cs_script/point_script";
import { Mount, System, Util } from "scriptedeuch";

const soundEventSystem = Mount.Register("SoundEvents", new System.SoundEvent({
  debug: false,
}));

Mount.Register("GameAnnouncer", new System.GameAnnouncer({
  callback:(obj) => {
    let {player_pawn, player_stats} = obj;
    let {kills_with_same_weapon = 0,
         killing_spree_weapon_name = null,
         kills_since_interval = 0,
         kills_since_death = 0,
         enemy_killed = null, // CSPlayerPawn, last enemy killed (or teammate)
         enemy_had_killing_spree = false,
         enemy_was_teammate = false} = player_stats;

    CSS.Msg("Player Name: " + Util.GetPlayerName(player_pawn));
    CSS.Msg("Player Stats: " + JSON.stringify(player_stats));

    // Kill Ping
    soundEventSystem.PlaySoundToPlayer(player_pawn, "Vote.Passed", true);
}});
Mount.Start();
```

## Library Modules

The Quickstart only touches the framework and its mountable systems. Most
of the library is exposed as standalone namespaces; `Mount` and `Color` are
package-root exports.

| Module | What it provides |
| ------ | ------ |
| `Mount` (root class) | Runtime mounter: registers, starts, stops, and enables systems and actors. |
| `Base` | Framework core: abstract `System` and `Actor` classes, `ThinkTask`, `MessageTask`, plus `Asset`/`Default` helpers. |
| `System` | Ready-made mountable systems: `PlayerHealthRegeneration`, `PlayerModelChanger`, `DoubleJump`, `KnifeDash`, `GameAnnouncer`, `SoundEvent`, `FreezeTime`, `Dialog`, `DeathmatchSpawner`, `PlayerSliding`, `Scheduling`, `WeaponReplacement`. |
| `Actor` | Auto-mounting actors: `Projectile`, `Explosion`, `PlayerMount`, `PlayerInvincibility`. |
| `Effect` | `Controller` and `IEffect` for composable status and environmental effects that react to one another. |
| `Event` | Tagged `Listener`/`Sender` messaging plus global `OnActivate`, `OnRoundStart`, `OnRoundEnd`, and `OnPlayerJump` events. |
| `Entity` | Typed wrappers over CS2 entities such as `FuncButton`, `EnvironmentFade`, `CustomHudLayout`, `TriggerTeleport`, `PropDynamic`, and particle systems. |
| `Math` | `Vector2`/`Vector3`, `QAngle`, `BBox2`/`BBox3`, `Point2`/`Point3`, `LineSegment2`/`LineSegment3`, `Voronoi`, and easing functions. |
| `Grid` | `Grid3D` for grid data, with `SubGrid`, `SubView`, `GridLens`, and `PathFinding`. |
| `Random` | `SeededRandomNumberGenerator`, `RandomChoiceGenerator`, and `RandomInteger`/`RandomWord`/`RandomSeed`. |
| `Noise` | `SimplexNoise` for 2D procedural noise. |
| `Procgen` | `DiffusionLimitedAggregation`, `RoomGeneration`, and `PathCrawler`. |
| `Util` | Helpers such as `GetPlayerName`, `AllPlayers`, `DeepCopy`, `range`, `UniqueGen`, `Memoize`, and `GenerateAddOutput`. |
| `Color` (root class) | `Color` class with HSLA conversion and CS2 color-interface compatibility. |

### Grouped overview

- **Framework** (`Base`, `System`, `Actor`, `Effect`, `Event`): define
  event-driven systems, spawn auto-mounting actors, and route messages
  between them. This is the layer demonstrated in the Quickstart.
- **Data and generation** (`Math`, `Grid`, `Random`, `Noise`, `Procgen`):
  math primitives, grid storage and pathfinding, seeded randomness, noise,
  and procedural layout algorithms.
- **Entities and presentation** (`Entity`, `Color`): typed entity wrappers
  and color manipulation.
- **Utilities** (`Util`): small shared helpers for players, entities, and names.

### Standalone modules

Most namespaces are plain TypeScript and can be imported without starting
`Mount`:

```typescript
import { Math, Random, Grid } from "scriptedeuch";

// Math: adapt CS2 vectors or build them directly.
const forward = Math.Vector3.From({ x: 0, y: 0, z: 1 });
const offset = forward.scale(128).add(Math.Vector3.Zero);

// Random: reproducible values from a seed.
const rng = new Random.SeededRandomNumberGenerator("my-map-seed");
const roll = rng.randomInteger(1, 6);
const loot = rng.randomDistribution({ rifle: 3, pistol: 5, knife: 1 });

// Grid: pathfind across a grid of costs.
const costs = new Grid.Grid3D<number>({ width: 16, height: 16, sentinel: 1 });
const finder = new Grid.PathFinding(costs);
const route = finder.getShortestPaths({ x: 0, y: 0 }).getPathTo(15, 15);
```

## Detailed Description

**scriptedeuch** as a fundamental step employs a *Mount*ing process (`Mount`),
  which works closely with System classes (`Base.System`).

How you would typically write a CS script
```typescript
import { Instance } from "cs_script/point_script";

function DoSomethingOnActivate() {
  //...
}

function DoSomethingOnActivate2() {
  //...
}

function DoSomethingOnPlayerKill(event) {
  //...
}

function DoSomethingOnPlayerKill2(event) {
  //...
}

function DoSomethingOnPlayerReset(event) {
  //...
}

Instance.OnActivate(() => {
  Instance.Msg("My Scripts are Activated!");
  DoSomethingOnActivate();
  DoSomethingOnActivate2();
});

Instance.OnPlayerKill((event) => {
  DoSomethingOnPlayerKill(event);
  DoSomethingOnPlayerKill2(event);
});

Instance.OnPlayerReset((event) => {
  DoSomethingOnPlayerReset(event);
});

// ...
```

Here's the same example written using the **scriptedeuch** mounter
`Mount` and systems framework `Base.System`. Individual systems
can handle events independently of the Instance event handler.

```typescript
//import { Instance } from "cs_script/point_script";
import { Base, Mount } from "scriptedeuch";

class DoSomething extends Base.System {
  constructor() {
    super();
  }

  override OnActivate() {
    // DoSomethingOnActivate()
  }

  override OnPlayerKill(event) {
    // DoSomethingOnPlayerKill(event)
  }

  override OnPlayerReset(event) {
    // DoSomethingOnPlayerReset(event)
  }
}

class DoSomething2 extends Base.System {
  constructor() {
    super();
  }

  override OnActivate() {
    // DoSomethingOnActivate2()
  }

  override OnPlayerKill(event) {
    // DoSomethingOnPlayerKill2(event)
  }
}

// Register system instances with our mounter, give them unique names
Mount.Register("DoSomething", new DoSomething());
Mount.Register("DoSomething2", new DoSomething2());

// Start our mounter.
Mount.Start(); // Attaches Instance.On* events to the registered systems.
```

The separation of concerns and encapsulation of logic into individual
systems allows for easier code re-use.

### I think, therefore I am.

The mounter also replaces `Instance.SetThink` and
`Instance.SetNextThink` functionality. Systems can override
`Base.System.Think()` and set their own *Tick Rate*. (Default, every available tick, 64-Tick)

```typescript
import { Instance as CSS } from "cs_script/point_script";
import { Base, Mount } from "scriptedeuch";

class RepeatingMsgs extends Base.System {
  private num: number = 0;
  private msgs: Array<string>;

  constructor(msgs: Array<string>) {
    super();
    // this.SetTick(128); // Default (pegged at 64-Tick)
    this.SetTickInterval(1); // Every Second
    this.msgs = msgs;
  }

  override Think() {
    const len = this.msgs.length;
    CSS.Msg(this.msgs[this.num++ % len]);
  }
}
Mount.Register("Clock", new RepeatingMsgs(["Tick!", "Tock!"]));
Mount.Start();
```

### Actors, and how they tag along

Here's the same example, but with `Base.Actor`

```typescript
import { Instance as CSS } from "cs_script/point_script";
import { Base, Mount } from "scriptedeuch";

class RepeatingMsgs extends Base.Actor {
  private num: number = 0;
  private msgs: Array<string>;

  constructor(msgs: Array<string>) {
    super();
    // this.SetTick(128); // Default (pegged at 64-Tick)
    this.SetTickInterval(1); // Every Second
    this.msgs = msgs;
  }

  override Think() {
    const len = this.msgs.length;
    CSS.Msg(this.msgs[this.num++ % len]);
  }

  override Dispose() {
    CSS.Msg("I'm Dead!");
  }
}

const clock = new RepeatingMsgs(["Tick!", "Tock!"]);
Mount.Start();
```

Note the key differences between Actors and Systems:

- Actors do not maintain Instance event overloads (`Instance.On*`, ...); this pattern is used
  primarily in Systems.

- Actors do not explicitly register with the mounting system. They
  will automatically mount an internal `ActorSystem` system registered
  with the mounter as `"DefaultActorPool"` upon construction.

- Actors maintain their own lifetime, and are removed with
  `Base.Actor.Remove()`. Upon removal within the internal
  `ActorSystem`, the overridable `Base.Actor.Dispose()` method is
  called.

- Actors can communicate with each other, and everything can
  communicate with Actors. This is explained in the next section.

### Actor Messaging Explained

Actors communicate with each other through the DefaultActorPool system.
This system is auto-mounted upon Base.Actor creation, and communicates
messages between individual actors and systems.

Consider this example
```typescript
import { Instance as CSS } from "cs_script/point_script";
import { Base, Mount } from "scriptedeuch";

class Dog extends Base.Actor {
  static Tag: string = "DogTag";
  name: string;

  constructor(name) {
    super();
    this.SetTickInterval(15); // New Thought every 15 Seconds
    this.name = name;
  }

  override Think() {
    CSS.Msg("Bark!");
    // if (this.state == ...)
    // Roam
    // Bark
    // Sit
    // Play
    // Move Around
    // Growl at Nearby Player
  }

  HandleComeHere(event_data) {
    // ComeHere Implementation
    CSS.Msg("Arf! Arf!");
  }

  HandleSit(event_data) {
    // Sit Implementation
    CSS.Msg("*pant* *pant*");
  }

  override ReceiveMessage(tag: string, data: any) {
    if (tag !== Dog.Tag) return;
    const { dog_name, event_name, event_data = {} } = data;

    // Broadcast Dog Messages
    if (event_name == "FoodIsReady!") {
      this.HandleComeHere(event_data);
    }

    if (event_name == "KillAll") {
      this.Remove(); return;
    }

    // Specific Dog Messages
    if (dog_name !== this.name) return;

    if (event_name == "ComeHere") {
      this.HandleComeHere(event_data);
    }
    else if (event_name == "Sit") {
      this.HandleSit(event_data);
    }
    else if (event_name == "Kill") {
      this.Remove();
    }
  }

  override Dispose() {
    // Remove Entity, dispose of the Dog.
  }
}

class DogSystem extends Base.System {
  constructor() {
    super();
  }

  static SendMessage(dog_name, event_name, event_data = {}) {
    Base.Actor.SendMessage(Dog.Tag, { dog_name, event_name, event_data });
  }

  static Sit(dog_name) {
    DogSystem.SendMessage(dog_name, "Sit");
  }

  static ComeHere(dog_name) {
    DogSystem.SendMessage(dog_name, "ComeHere");
  }

  static GatherDogs() {
    DogSystem.SendMessage(null, "FoodIsReady!");
  }

  static KillAll() {
    DogSystem.SendMessage(null, "KillAll");
  }

  static Kill(dog_name) {
    DogSystem.SendMessage(dog_name, "Kill");
  }

  override OnRoundStart() {
    // Spawn some Dawgs
    new Dog("Lucy");
    new Dog("Betty");
    new Dog("Stevie");
    new Dog("Bartman");
    new Dog("Bertdude");
  }

  override OnRoundEnd() {
    DogSystem.GatherDogs();
    DogSystem.KillAll();
  }
}
Mount.Register("Dogs", new DogSystem());
Mount.Start();
```

Actors communicate with each other through the static method
`Base.Actor.SendMessage(key: string, data: any)`. All actors have the overridable method
`Base.Actor.ReceiveMessage(key: string, data: any)`, which can be used
as an event messaging system to build interactions between actors and systems.

### Mount System Actor Model

![Mount System Actor Model Diagram](media/Mount_System_Actor_Model.png)


## Development & Testing

To install dependencies:

```bash
bun install
```

To test:

```bash
bun test
```

To develop:

```bash
bun run build
```

OR

```bash
bun run watch
```

## References

- [Bun](https://bun.com/)

- [CS2 Scripting API](https://www.source2.wiki/Scripting/Counter-Strike%202/cs_script/functionList?game=any)

## Related Projects

- [BundledEuch](https://github.com/Orb-Workshop/bundledeuch)

- [bounty_mode](https://github.com/Orb-Workshop/bounty_mode)

- [trigger_invincibility](https://github.com/Orb-Workshop/trigger_invincibility)

- [trigger_explosion](https://github.com/Orb-Workshop/trigger_explosion)