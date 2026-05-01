import { _decorator, Component, math } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('CharacterFloat')
export class CharacterFloat extends Component {

    @property speed = 0.8;
    @property range = 6;

    private _initY = 0;

    onLoad() {
        this._initY = this.node.position.y;
    }

    update() {
        const t = Math.sin(Date.now() * 0.0012 * this.speed);
        this.node.setPosition(
            this.node.position.x,
            this._initY + t * this.range,
            0
        );
    }
}