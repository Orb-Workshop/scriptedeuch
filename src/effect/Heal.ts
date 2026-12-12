/**

 */

import type IEffect from "./IEffect";

export default class Heal implements IEffect {
    heal_amount: number;
    tick_time: number = 0;
    duration: number;

    constructor(heal_amount: number, duration: number = 0) {
	this.heal_amount = heal_amount;
	this.duration = duration;
    }
}
