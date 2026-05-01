import { _decorator, Component, Node, Sprite, SpriteFrame } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Main_Scene')
export class Main_Scene extends Component {
    @property({ type: Node, tooltip: "字体节点" })
    front_with?: Node | null;//bug:属性不能是下划线开头，引擎中显示不出来

    @property({ type: [SpriteFrame], tooltip: "存储不同时间的背景" })
    bk_time: SpriteFrame[] | null = [];
    @property({ type: [SpriteFrame], tooltip: "存储不同时间的字体" })
    font_time: SpriteFrame[] | null = [];

    sp_bk: Sprite | null;
    sp_font?: Sprite | null
    start() {
        if (this.front_with) {
            this.sp_font = this.front_with.getComponent(Sprite);
        }
        this.sp_bk = this.node.getComponent(Sprite);
        this.sp_font && this.sp_bk ? this.updateDate() : console.log("!");
    }

    updateDate() {
        const _now = new Date();
        const calc = (_now: Date) => {
            var h = _now.getHours();
            return Math.floor(h / 6);
        }
        var idx = calc(_now);
        if (idx >= 0 && idx < this.bk_time.length) {
            this.sp_bk.spriteFrame = this.bk_time[idx];
            if (idx == 1 || idx == 2) {
                this.sp_font.spriteFrame = this.font_time[0];
            }
            if (idx == 3) {
                this.sp_font.spriteFrame = this.font_time[1];
            }
            if (idx == 4 || idx == 5) {
                this.sp_font.spriteFrame = this.font_time[2];
            }
        }
    }
    update(deltaTime: number) {

    }
}


