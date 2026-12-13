[scriptedeuch](../../../../README.md) / [Entity](../README.md) / GameMoney

# GameMoney

## Hierarchy

[View Summary](../../../../hierarchy.md)

### Extends

- [`EntityHelper`](EntityHelper.md)

## Constructors

### Constructor

> **new GameMoney**(`entity`): `GameMoney`

#### Parameters

##### entity

`Entity`

#### Returns

`GameMoney`

#### Overrides

[`EntityHelper`](EntityHelper.md).[`constructor`](EntityHelper.md#constructor)

## Methods

### From()

> `static` **From**(`e`): `GameMoney`

#### Parameters

##### e

`Entity`

#### Returns

`GameMoney`

***

### Find()

> `static` **Find**(`r`): `GameMoney`

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`GameMoney`

***

### FindAll()

> `static` **FindAll**(`r`): `GameMoney`[]

#### Parameters

##### r

`string` | `RegExp`

#### Returns

`GameMoney`[]

***

### GiveMoney()

> **GiveMoney**(`player`, `amount`): `void`

#### Parameters

##### player

`CSPlayerPawn`

##### amount

`number`

#### Returns

`void`

***

### GiveTeamMoney\_T()

> **GiveTeamMoney\_T**(`amount`): `void`

#### Parameters

##### amount

`number`

#### Returns

`void`

***

### GiveTeamMoney\_CT()

> **GiveTeamMoney\_CT**(`amount`): `void`

#### Parameters

##### amount

`number`

#### Returns

`void`

***

### SetMoneyAmount()

> **SetMoneyAmount**(`value`, `opts?`): `void`

#### Parameters

##### value

`number`

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### AddMoneyPlayer()

> **AddMoneyPlayer**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### AddTeamMoneyTerrorist()

> **AddTeamMoneyTerrorist**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### AddTeamMoneyCT()

> **AddTeamMoneyCT**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### SpendMoneyFromPlayer()

> **SpendMoneyFromPlayer**(`opts?`): `void`

#### Parameters

##### opts?

`Partial`\<`EntFireOptions`\> = `{}`

#### Returns

`void`

***

### OnMoneySpent()

> **OnMoneySpent**(`callback`): `GameMoney`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`GameMoney`

***

### OnMoneySpentFail()

> **OnMoneySpentFail**(`callback`): `GameMoney`

#### Parameters

##### callback

`ConnectOutputCallback`

#### Returns

`GameMoney`
