# scriptedeuch API

TypeScript API reference for **scriptedeuch**, a library and framework for
CS2 workshop maps. For an introduction, quickstart examples, and the
actor/system model, see the
[project README](https://github.com/Orb-Workshop/scriptedeuch#readme).

## How to read these docs

- Each namespace (`Base`, `System`, `Actor`, `Entity`, ...) has its own
  index page. Declarations are generated as separate pages inside that
  namespace, so you can open a single class instead of scrolling one large
  file.
- Inherited members are documented once on their base class page, so each
  subclass page lists only the members it declares or overrides.
- Signatures, parameters, and properties are rendered as lists, and inline
  object option types are expanded, so option names are readable.
- `Mount` is exported from the package root. It is the runtime entry point
  for registering `Base.System` and `Base.Actor` instances.

## Modules at a glance

| Module | Purpose |
| ------ | ------ |
| `Mount` (root class) | Registers, starts, stops, and enables `Base.System` and `Base.Actor` instances. |
| `Base` | Abstract `System` and `Actor` classes, `ThinkTask`, `MessageTask`, `Asset`, `Default`. |
| `System` | Ready-made mountable gameplay systems (health regen, models, double jump, knife dash, announcer, and more). |
| `Actor` | Auto-mounting actors such as `Projectile`, `Explosion`, `PlayerMount`, and `PlayerInvincibility`. |
| `Effect` | `Controller` and `IEffect` for interacting status and environmental effects. |
| `Event` | Tagged `Listener`/`Sender` messaging and global round/player events. |
| `Entity` | Typed wrappers for CS2 entities (`FuncButton`, `EnvironmentFade`, `CustomHudLayout`, and others). |
| `Math` | `Vector2`/`Vector3`, `QAngle`, `BBox2`/`BBox3`, points, line segments, `Voronoi`, easing. |
| `Grid` | `Grid3D`, `SubGrid`, `SubView`, `GridLens`, and `PathFinding`. |
| `Random` | Seeded and unseeded randomness helpers, including `SeededRandomNumberGenerator`. |
| `Noise` | 2D `SimplexNoise`. |
| `Procgen` | `DiffusionLimitedAggregation`, `RoomGeneration`, and `PathCrawler`. |
| `Util` | Player, entity, naming, and object helpers. |
| `Color` (root class) | `Color` class with HSLA conversion and CS2 color compatibility. |

## Namespaces

- [Actor](scriptedeuch/namespaces/Actor/README.md)
- [Base](scriptedeuch/namespaces/Base/README.md)
- [Effect](scriptedeuch/namespaces/Effect/README.md)
- [Entity](scriptedeuch/namespaces/Entity/README.md)
- [Event](scriptedeuch/namespaces/Event/README.md)
- [Grid](scriptedeuch/namespaces/Grid/README.md)
- [Math](scriptedeuch/namespaces/Math/README.md)
- [Noise](scriptedeuch/namespaces/Noise/README.md)
- [Procgen](scriptedeuch/namespaces/Procgen/README.md)
- [Random](scriptedeuch/namespaces/Random/README.md)
- [System](scriptedeuch/namespaces/System/README.md)
- [Util](scriptedeuch/namespaces/Util/README.md)

## Classes

- [Color](classes/Color.md)
- [Mount](classes/Mount.md)
