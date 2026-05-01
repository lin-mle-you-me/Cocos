import { _decorator, Component, Node, Animation, AnimationClip, tween, Vec3, v3, settings } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Data')    
class Data {
    @property(String)
    Name: String = '';
    @property(Node)
    Btn: Node | null = null;
}
@ccclass('XbpDOjy8q9B_XbpDOjy8q10_Model1')
export class XbpDOjy8q9B_XbpDOjy8q10_Model1 extends Component {
    @property
    MoveSpeed: number = 0;

    @property([Data])
    nameBtn: Data[] = [];

    PosMap: Map<Node, Vec3> = new Map<Node, Vec3>();
    anim: Animation = null;
    clips: AnimationClip[] = [];

    private move_handle: () => void = this.SettingMove.bind(this);
    protected onLoad(): void {
        this.init();
    }
    start() {
        this.anim = this.node.getComponent(Animation);
        if (this.anim) {
            this.clips = this.anim.clips;
        }
    }
    init() {
        this.nameBtn.forEach((x) => {
            if (x) {
                this.PosMap.set(x.Btn, x.Btn.position.clone())
            }
        });
    }
    protected onEnable(): void {
        this.SettingMove();
        this.schedule(this.move_handle, 1);
    }
    protected onDisable(): void {
        this.unschedule(this.move_handle);
    }
    SettingMove() {
        for (let d of this.nameBtn.values()) {
            const btn = d.Btn;
            const pos = this.PosMap.get(btn) ?? v3(0, 0, 0);
            if (pos != v3(0, 0, 0)) {
                const x = pos.x + (Math.random() - 0.5) * this.MoveSpeed * 2;
                const y = pos.y + (Math.random() - 0.5) * this.MoveSpeed * 2;
                tween(btn).
                    to(0.9, { position: v3(x, y, btn.position.z) })
                    .start();
            }
        }
    }
    onEnClick() {
        this.anim.play("onEnClick");
    }
    onDisClick() {
        this.anim.play("onDisClick");
    }
}


