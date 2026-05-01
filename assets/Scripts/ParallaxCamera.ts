import { _decorator, Component, math, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('ParallaxCamera')
export class ParallaxCamera extends Component {

    @property({ tooltip: "移动速度" })
    public speed = 0.4;

    @property({ tooltip: "偏移幅度" })
    public range = 3;

    private _startPos: Node['position'];

    onLoad() {
        this._startPos = this.node.position.clone();
    }

    update(dt: number) {
        const time = Date.now() * 0.001;
        const dx = Math.sin(time * this.speed * 0.7) * this.range;
        const dy = Math.cos(time * this.speed * 0.5) * this.range * 0.5;

        this.node.setPosition(
            this._startPos.x + dx,
            this._startPos.y + dy,
            this._startPos.z
        );
    }
}