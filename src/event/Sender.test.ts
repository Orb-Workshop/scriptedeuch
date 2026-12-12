import { test } from "bun:test";
import Sender from "./Sender";


test("Sender init 1", () => {
    new Sender("TestTag");
});

