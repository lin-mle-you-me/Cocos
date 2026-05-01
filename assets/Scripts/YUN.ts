import { _decorator, Component, director, math, Node, random, tween, v3, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('YUN')
export class YUN extends Component {

    speed: number = 0.5;

    @property({ tooltip: "图层中的位置,默认值为:202.449" })
    midx: number = 0;

    @property({ tooltip: "图层外的位置,默认值为:1450.748" })
    basex: number = 0;

    @property({ type: Vec2, tooltip: "随机值范围,默认值为(1,2)" })
    range: Vec2 = new Vec2(1, 3);

    protected onLoad(): void {
        this.speed = math.randomRange(this.range.x, this.range.y);
        //bug：全局监听
        director.on("playLoad", this.playLoad, this);
        director.on("playExit", this.playExit, this);
    }

    public playLoad() {
        // console.log("Load");
        tween(this.node)
            .to(this.speed, {
                position: v3(this.basex, this.node.position.y)
            })
            .start();
    }

    public playExit() {
        // console.log('Exit');
        tween(this.node)
            .to(this.speed, {
                position: v3(this.midx, this.node.position.y)
            })
            .start();
    }


    protected onDestroy(): void {
        director.off("playLoad", this.playLoad, this);
        director.off("playExit", this.playExit, this);
    }
}