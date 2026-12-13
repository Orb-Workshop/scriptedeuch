[scriptedeuch](../../../../../../README.md) / [Base](../../../README.md) / [Asset](../README.md) / FindByClass

# FindByClass()

> **FindByClass**(`classname`, `r`): `Entity` \| `null`

Search for a class type partially matching a given entity
name. This can be expressed as a Regular Expression.

- This lookup can be used to get around Fixup Entity prefabs,
  since it will match against partial strings.

## Parameters

### classname

`string`

### r

`string` | `RegExp`

## Returns

`Entity` \| `null`

The first entity encountered partially matching the string, or matching the regex. If nothing is found, it returns `null`.

## See

[Entity List](https://cs2.poggu.me/dumped-data/entity-list)
