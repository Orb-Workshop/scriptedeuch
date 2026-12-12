import {
    CSInputs,
} from "cs_script/point_script";
import * as Base from "../base";
import * as Util from "../util";

const DEFAULT_JUMP_VELOCITY = 350;

export default class DoubleJumpSystem extends Base.System {
    private jump_velocity: number;
    constructor(jump_velocity: number = DEFAULT_JUMP_VELOCITY) {
        super();
        this.jump_velocity = jump_velocity;
    }

    override Think(): void {
        Util.AllPlayers().forEach((player) => {
            const p = player as any;
            if (player.GetGroundEntity()) {
                p.is_double_jump_ready = false;
                p.is_double_jump_used = false;
                return;
            }
            if (!player.WasInputJustPressed(CSInputs.JUMP)) return;
            if (p.is_double_jump_used) return;
            if (!p.is_double_jump_ready) {
                p.is_double_jump_ready = true;
                return;
            }
            
            const velocity = player.GetAbsVelocity();
            velocity.z += this.jump_velocity;
            
            player.Teleport({ velocity });
            p.is_double_jump_used = true;
        });
    }
}
