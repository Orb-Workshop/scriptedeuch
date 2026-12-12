import { Instance as CSS, CSPlayerPawn, PointTemplate } from "cs_script/point_script";
import type { Entity } from "cs_script/point_script";
import { System, Default } from "../base";
import { GetPlayerName } from "../util";

function ErrorMessage(msg: string) {
    CSS.Msg("Game Announcer Error: " + msg);
}

type AttachSoundToPlayerParams = {
    player_pawn: CSPlayerPawn,
    soundevent_name: string,
    debug?: boolean,
}

function AttachSoundToPlayer({
    player_pawn,
    soundevent_name,
    debug = false,
}: AttachSoundToPlayerParams) {

    if (!(player_pawn instanceof CSPlayerPawn)) {
        ErrorMessage("player_pawn is not an instance of CSPlayerPawn.");
        return null;
    }
    if (soundevent_name === null) return null;

    let soundevent_template = Default.SoundTemplate();
    if (!(soundevent_template instanceof PointTemplate)) {
        ErrorMessage(`soundevent point_template is missing...`);
        return null;
    }

    const player_position = player_pawn.GetEyePosition();
    let soundevent_spawn = soundevent_template.ForceSpawn(player_position);
    if (!(soundevent_spawn instanceof Array)) {
        ErrorMessage("Failed to spawn soundevent...");
        return null;
    }
    let empty_entity = soundevent_spawn[0]!;
    let soundevent_entity = soundevent_spawn[1]!;

    // Slight Workaround: attempting to parent the point_soundevent
    // directly failed to work, so i'm parenting a
    // prop_dynamic_ornament, which has the point_soundevent parented.
    // FIXME: attempt to get best practise working, possibly a bug on valve's end.
    empty_entity.Teleport({position: player_position});
    empty_entity.SetParent(player_pawn);
    //CSS.EntFireAtTarget({target: empty_entity, input: "SetParentAttachment", value: "head_0"});
    CSS.EntFireAtTarget({target: soundevent_entity, input: "SetSoundEventName", value: soundevent_name});
    if (debug) CSS.DebugSphere({center: player_position, radius: 5, duration: 5});
    return soundevent_entity;
}


class PlayerSoundEventController {
    private event_listing: Array<any> = [];
    private current_sound_is_playing: boolean = false;
    private player_pawn: CSPlayerPawn;
    private soundevent_timeout: number;
    private debug: boolean;

    constructor({
        player_pawn,
        soundevent_timeout = 5., // Seconds
        debug = false,
    }: {
        player_pawn: CSPlayerPawn,
        soundevent_timeout?: number,
        debug?: boolean,
    }) {
        this.player_pawn = player_pawn;
        this.soundevent_timeout = soundevent_timeout;
        this.debug = debug;
    }

    queueSound({
        soundevent_name,
        soundevent_entity,
    }: {
        soundevent_name: string,
        soundevent_entity: Entity,
    }) {
        const connection_id = CSS.ConnectOutput(soundevent_entity, "OnSoundFinished", (_) => {
            this._popQueue();
            this.current_sound_is_playing = false;
            CSS.DisconnectOutput(connection_id);
        });
        this._pushQueue({soundevent_name, soundevent_entity});
    }

    _pushQueue(obj: any) {
        this.event_listing.push(obj);
    }

    _popQueue() {
        let elem = this.event_listing[0];
        this.event_listing = this.event_listing.slice(1, this.event_listing.length);
        return elem;
    }

    _startNextSound() {
        if (this.event_listing.length <= 0) return;
        const {soundevent_name, soundevent_entity} = this.event_listing[0];
        CSS.EntFireAtTarget({target: soundevent_entity, input: "StartSound"});
        this.event_listing[0].time_started = CSS.GetGameTime();
        const player_name = GetPlayerName(this.player_pawn) || "N/A";
        if (this.debug) CSS.Msg(`Played Soundevent '${soundevent_name}' to Player '${player_name}'`);
        this.current_sound_is_playing = true;
    }

    think() {
        if (this.event_listing.length <= 0) return;

        // Edge Case: The Sound Started, but OnSoundFinished failed to fire
        // So we kill it after a timeout period to continue the event queue.
        const { soundevent_name, time_started = CSS.GetGameTime() } = this.event_listing[0];
        const current_game_time = CSS.GetGameTime();
        if ((current_game_time - time_started) >= this.soundevent_timeout) {
            CSS.Msg(`Sound Event '${soundevent_name}' Timed Out!`);
            this.current_sound_is_playing = false;
            this._popQueue();
        }

        if (!this.current_sound_is_playing) {
            this._startNextSound();
        }
    }
}

export default class SoundEventSystem extends System {
    private player_listing: Map<CSPlayerPawn, PlayerSoundEventController> = new Map();
    private soundevent_timeout: number;
    private debug: boolean;

    constructor({
        tick_rate = 128.,
        soundevent_timeout = 5., // Seconds
        debug = false,
    }: {
        tick_rate?: number,
        soundevent_timeout?: number,
        debug?: boolean,
    } = {}) {
        super();
        this.SetTick(tick_rate);
        this.soundevent_timeout = soundevent_timeout;
        this.debug = debug;
    }

    override OnActivate() {
        CSS.Msg("Sound Event System Activated!");
    }

    public PlaySoundToPlayer(player_pawn: CSPlayerPawn, soundevent_name: string, immediate=false) {
        const soundevent_entity = AttachSoundToPlayer({player_pawn, soundevent_name, debug: this.debug});
        const player_name = GetPlayerName(player_pawn) ?? "N/A";
        if (!soundevent_entity) return;

        if (immediate) {
            // Play Immediately.
            CSS.EntFireAtTarget({target: soundevent_entity, input: "StartSound"});
            if (this.debug) CSS.Msg(`Played Soundevent '${soundevent_name}' to Player '${player_name}'`);
        }
        else {
            // Place in Sound Queue.
            this.queueSoundToPlayer({player_pawn, soundevent_entity, soundevent_name});
            if (this.debug) CSS.Msg(`Queued Soundevent '${soundevent_name}' to Player '${player_name}'`);
        }
    }

    private queueSoundToPlayer(obj: any) {
        obj = obj || {};
        const {
            player_pawn,
            soundevent_name,
            soundevent_entity,
        } = obj;
        if (!(player_pawn instanceof CSPlayerPawn)) return;
        const event_controller = this._getPlayer(player_pawn);
        event_controller.queueSound({soundevent_entity, soundevent_name});
    }

    private _getPlayer(player_pawn: CSPlayerPawn): PlayerSoundEventController {
        if (!this.player_listing.has(player_pawn))
            this.player_listing.set(player_pawn, new PlayerSoundEventController(
                {player_pawn, soundevent_timeout: this.soundevent_timeout}));
        return this.player_listing.get(player_pawn)!;
    }

    private _cleanup() {
        for (const player_pawn of this.player_listing.keys()) {
            if (!player_pawn.IsValid()) {
	        this.player_listing.delete(player_pawn);
            }
        }
    }

    override Think() {
        for (const event_controller of this.player_listing.values()) {
            event_controller.think();
        }
        this._cleanup();
    }
}

//const soundEventSystem = new SoundEventSystem();
