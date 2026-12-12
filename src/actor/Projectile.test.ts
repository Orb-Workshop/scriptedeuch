import { test } from "bun:test";
import { default as Projectile } from "./Projectile";

test("Projectile Creation", () => {
    new Projectile();
});
