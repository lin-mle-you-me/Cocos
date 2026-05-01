import { _decorator, Component, Node, Vec3, input, Input, math, view } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('MouseParallax')
export class MouseParallax extends Component {
    @property
    get intensity() { return 16; }

    @property
    get smooth() { return 8; }

    @property([Node])
    layers: Node[] = [];

    @property([Vec3])
    factors: Vec3[] = [];

    private _initPos: Vec3[] = [];
    private _targetX = 0;
    private _currentX = 0;

    onLoad() {
        this.layers.forEach(nd => this._initPos.push(nd.position.clone()));
        input.on(Input.EventType.MOUSE_MOVE, this.onMouseMove, this);
    }

    onDestroy() {
        input.off(Input.EventType.MOUSE_MOVE, this.onMouseMove, this);
    }

    private onMouseMove(e: any): void {
        let mouse;
        if (e && typeof e.getLocation === 'function') {
            mouse = e.getLocation();
        } else {
            return;
        }

        const size = view.getVisibleSize();
        const rx = (mouse.x / size.width - 0.5) * 2;
        this._targetX = -rx * this.intensity;
    }

    private reset() {
        this._targetX = 0;
    }

    update(dt: number) {
        this._currentX = math.lerp(this._currentX, this._targetX, dt * this.smooth);

        this.layers.forEach((nd, i) => {
            const f = this.factors[i]?.x || 1;
            const p = this._initPos[i];
            nd.setPosition(p.x + this._currentX * f, p.y, p.z);
        });
    }
}