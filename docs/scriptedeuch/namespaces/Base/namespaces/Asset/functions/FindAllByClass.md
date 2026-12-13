[scriptedeuch](../../../../../../README.md) / [Base](../../../README.md) / [Asset](../README.md) / FindAllByClass

# FindAllByClass()

> **FindAllByClass**(`classname`, `r`): `Entity`[]

Search through cs2 entities of type `classname` partially matching multiple entity
names. This can be expressed as a Regular Expression.

- This lookup can be used to get around Fixup Entity prefabs,
  since it will match against partial strings.

## Parameters

### classname

`string`

### r

`string` | `RegExp`

## Returns

`Entity`[]

A list of entities partially matching the string, or matching the regex. If nothing is found, it returns an empty list.

## See

[Entity List](https://cs2.poggu.me/dumped-data/entity-list)
