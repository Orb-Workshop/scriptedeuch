/**
   
 */
import type { Entity } from "cs_script/point_script";
import * as Event from "../event";

export function RemoveActorOnRoundEnd(a: Entity): void {
    const listener = Event.GetGlobalListener();
    listener.On("RoundEnd", () => { a.Remove(); listener.Remove(); })
}
