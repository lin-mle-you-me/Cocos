import { _decorator, Component, EventMouse, input, Input, Node, NodeEventType, tween, UI, UITransform, v2, v3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('MainmenuBtn')
export class MainmenuBtn extends Component {
    @property(Node)
    bk: Node | null = null;
    @property(Node)
    fg: Node | null = null;
    @property({ type: Node, tooltip: "XbpDOjy8q10" })
    XDO: Node | null = null;

    @property({ tooltip: "菜单缩放最小值" })
    fgscalemi: number = 0;
    @property({ tooltip: "菜单缩放最大值" })
    fgscalemx: number = 0;
    @property({ tooltip: "长按时间" })
    longPressTime: number = 0;
    @property({ tooltip: "长按时间" })
    candleMoveDis: number = 0;

    _pressTimer: any = null;
    _isLongPressed: boolean = false;
    _pressStartTime: number = 0;

    _calcXODPos: (event: EventMouse) => void = null;//Bug:没有赋值表示这只是一个声明
    start() {
        this.Init();
    }

    Init() {
        this.bk.active = false;
        this.XDO.active = true;
        this.fg.scale = v3(this.fgscalemi, this.fgscalemi, this.fg.scale.z);
        this.fg.position = v3(569.589, -65.785, this.fg.position.z);
    }
    protected onEnable(): void {
        this.node.on(Node.EventType.MOUSE_DOWN, this.onMouseDown, this);
        this.node.on(Node.EventType.MOUSE_UP, this.onMouseUp, this);//单击检测速率上on>input.on
    }
    protected onDisable(): void {
        this.node.off(Node.EventType.MOUSE_DOWN, this.onMouseDown, this);
        this.node.on(Node.EventType.MOUSE_UP, this.onMouseUp, this);
        input.off(Input.EventType.MOUSE_UP, this.onMouseUp, this);
        if (this._calcXODPos) {
            input.off(Input.EventType.MOUSE_MOVE, this._calcXODPos, this);
            this._calcXODPos = null;
        }
        if (this._pressTimer) {
            clearTimeout(this._pressTimer);
            this._pressTimer = null;
        }
    }
    onMouseDown(event: EventMouse) {//长按还是短按
        input.on(Input.EventType.MOUSE_UP, this.onMouseUp, this);
        this._isLongPressed = false;
        this._pressStartTime = Date.now();
        if (this._pressTimer) {
            clearTimeout(this._pressTimer);
            this._pressTimer = null;
        }
        this._pressTimer = setTimeout(() => {
            this._isLongPressed = true;
            this._pressTimer = null;
            this.onTriggerLongPress();
        }, Math.max(1e-3, this.longPressTime) * 1000);
    }
    onMouseUp(event: EventMouse) {
        if (this._pressTimer) {
            clearTimeout(this._pressTimer);
            this._pressTimer = null;
        }
        // console.log("Mouse UP");
        const duration = Date.now() - this._pressStartTime;
        if (!this._isLongPressed && duration < Math.max(1e-3, this.longPressTime) * 1000) {
            this.onTriggerShortPress();
        }
        if (this._calcXODPos) {
            input.off(Input.EventType.MOUSE_MOVE, this._calcXODPos, this);
            this._calcXODPos = null;
            tween(this.XDO).to(0.1, { position: v3(0, 0, this.XDO.position.z) }).start();
        }
        this._isLongPressed = false;
    }
    onTriggerShortPress() {
        // console.log("Short Pressed");
        tween(this.fg).
            call(() => {
                this.bk.active = true;
                this.XDO.active = false;
                this.bk.on(Node.EventType.MOUSE_DOWN, this.onBkMouseDown, this);
            }).
            to(0.2, {
                scale: v3(0.8, 0.8, this.fg.scale.z),
                position: v3(0, 0, this.fg.position.z)//放大Pos
            }).
            start();
    }
    onTriggerLongPress() {
        if (this._calcXODPos) input.off(Input.EventType.MOUSE_MOVE, this._calcXODPos, this);
        this._isLongPressed = true;
        // console.log("Long Pressed");
        this._calcXODPos = (event: EventMouse) => {
            const screen = event.getLocation();
            const ui = this.node.getComponent(UITransform) ?? null;
            if (ui && this.XDO) {
                const local = ui.convertToNodeSpaceAR(v3(screen.x, screen.y, 0));
                const center = this.node.getPosition();
                const dir = v2(local.x - center.x, local.y - center.y);
                if (dir.x == 0 && dir.y == 0) return;
                dir.normalize();
                this.XDO.setPosition(v3(dir.x * this.candleMoveDis, dir.y * this.candleMoveDis, this.XDO.position.z));
            }
        }
        input.on(Input.EventType.MOUSE_MOVE, this._calcXODPos, this);
    }
    onBkMouseDown() {
        tween(this.fg).
            to(0.2, {
                scale: v3(this.fgscalemi, this.fgscalemi, this.fg.scale.z),
                position: v3(569.589, -65.785, this.fg.position.z)//缩小Pos
            }).
            call(() => {
                this.bk.active = false;
                this.XDO.active = true;
                this.bk.off(Node.EventType.MOUSE_DOWN, this.onBkMouseDown, this);
            }).start();
    }
}
