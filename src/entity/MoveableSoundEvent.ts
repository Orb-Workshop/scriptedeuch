/**
   Wraps the sound event template.
 */
import type { Entity, EntFireOptions, Vector } from "cs_script/point_script";
import * as Base from "../base";
import * as SEMath from "../math";
import EntityHelper from "./EntityHelper";
import PointSoundEvent from "./PointSoundEvent";
import PointTemplate from "./PointTemplate";

export default class MoveableSoundEvent extends EntityHelper {
    private soundevent: PointSoundEvent;

    constructor(propDynamic: Entity, soundEvent: Entity) {
        super(propDynamic);
        this.soundevent = new PointSoundEvent(soundEvent);
    }

    public static Spawn(soundevent_name: string, position: Vector = SEMath.Vector3.Zero): MoveableSoundEvent {
        const template = PointTemplate.Find(Base.Default.SOUND_EVENT_TEMPLATE);
        const entities = template.ForceSpawn(position) ?? [];
        const propDynamic = entities[0];
        const soundEvent = entities[1];
        if (!propDynamic || !soundEvent)
            throw new Error("MoveableSoundEvent - failed to spawn sound event template");
        const soundevent = new MoveableSoundEvent(propDynamic, soundEvent);
        soundevent.SetSoundEventName(soundevent_name);
        return soundevent;
    }

    public SetSoundEventName(soundevent_name: string, opts: Partial<EntFireOptions> = {}): void {
        this.soundevent.SetSoundEventName(soundevent_name, opts);
    }

    public StartSound(opts: Partial<EntFireOptions> = {}): void {
        this.soundevent.StartSound(opts);
    }

    public StopSound(opts: Partial<EntFireOptions> = {}): void {
        this.soundevent.StopSound(opts);
    }
}
