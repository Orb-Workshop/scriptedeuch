import { test } from "bun:test";
import Listener from "./Listener";


test("Listener init 1", () => {
    new Listener("TestTag");
});

