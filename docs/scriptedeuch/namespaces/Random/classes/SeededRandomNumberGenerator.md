[scriptedeuch](../../../../README.md) / [Random](../README.md) / SeededRandomNumberGenerator

# SeededRandomNumberGenerator

Generate predictable randomness with a provided `seed` string.

## Constructors

### Constructor

> **new SeededRandomNumberGenerator**(`seed?`, `options?`): `SeededRandomNumberGenerator`

#### Parameters

##### seed?

`string` = `...`

##### options?

###### total_distribution?

`number`

#### Returns

`SeededRandomNumberGenerator`

## Methods

### \_getDistribution()

> **\_getDistribution**(`tupl`, `norm_factor`): `any`[][]

#### Parameters

##### tupl

\[`any`, `number`\][]

##### norm\_factor

`number`

#### Returns

`any`[][]

***

### randomDistribution()

> **randomDistribution**(`o`): `string`

Get random distribution based on keyvalue weights.

#### Parameters

##### o

`Object`

#### Returns

`string`

#### Example

```typescript
let srng = new SeededRandomNumberGenerator("Test2");
let dist = {
  Head: 2,
  Chest: 3,
  Legs: 1,
}
let gen = () => { return srng.randomDistribution(dist); };
console.log(gen()); // Head
console.log(gen()); // Head
console.log(gen()); // Legs
console.log(gen()); // Chest
console.log(gen()); // Chest
console.log(gen()); // Chest
```

***

### randomChance()

> **randomChance**(`norm`): `boolean`

`norm` is a value between 0.0 and 1.0, and returns true if the
generated value is less than `norm`.

#### Parameters

##### norm

`number`

#### Returns

`boolean`

#### Example

```ts
let srng = new SeededRandomNumberGenerator("Test");
let coinFlip = () => { return srng.randomChance(0.5); };
let quarter = () => { return coinFlip() && coinFlip(); };
let deca = () => { return srng.randomChance(0.1); };
```

***

### randomFloat()

> **randomFloat**(`start`, `end?`): `number`

#### Parameters

##### start

`number`

##### end?

`number`

#### Returns

`number`

***

### randomInteger()

> **randomInteger**(`start`, `end?`): `number`

#### Parameters

##### start

`number`

##### end?

`number`

#### Returns

`number`

***

### randomChoice()

> **randomChoice**\<`T`\>(`array`, `bDelete?`): `T` \| `null`

Returns a random choice from an array.
if `bDelete`, remove the element from the array.

#### Type Parameters

##### T

`T` = `any`

#### Parameters

##### array

`T`[]

##### bDelete?

`boolean` = `false`

#### Returns

`T` \| `null`

***

### randomCombination()

> **randomCombination**\<`T`\>(`array`, `count?`, `bDelete?`): `T`[]

Returns a random combination of values from the `array` as a
choice of values of size `count`
if `bDelete`, remove the elements from the array.

#### Type Parameters

##### T

`T` = `any`

#### Parameters

##### array

`T`[]

##### count?

`number` = `1`

##### bDelete?

`boolean` = `false`

#### Returns

`T`[]

***

### randomShuffle()

> **randomShuffle**\<`T`\>(`array`, `bCopy?`): `T`[]

Shuffles the elements of an array.
if `bCopy`, returns a new array.

#### Type Parameters

##### T

`T` = `any`

#### Parameters

##### array

`T`[]

##### bCopy?

`boolean` = `false`

#### Returns

`T`[]
