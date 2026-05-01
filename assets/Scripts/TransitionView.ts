import { _decorator, Component, Animation, AnimationClip, director, tween, EventMouse } from 'cc';
import { YUN } from './YUN';
const { ccclass, property } = _decorator;

@ccclass('TransitionView')
export class TransitionView extends Component {
    private static _instance?;
    public static get Instance() {
        return this._instance!;
    }
    @property({ tooltip: "设置场景切换的时间,默认时间为2" })
    during: number = 2;

    public isflag: boolean = false;//切换场景：false 场景切换成功：true
    private anim?: Animation;
    private clips?: AnimationClip[] = [];
    protected onLoad(): void {
        if (TransitionView._instance) {
            this.node.destroy();
            return;
        }
        TransitionView._instance = this;
        director.addPersistRootNode(this.node);
        director.on('director_after_scene_launch', this.loadSceneSuf, this);
    }
    public loadScene(name?: string) {//切换场景函数
        if (!name) return;
        this.loadScenePre();
        tween(this.node).delay(this.during).call(() => { director.loadScene(name); }).start();
    }
    private loadScenePre() {//切换场景前
        this.isflag = false;
        director.emit("playExit");
    }
    private loadSceneSuf() {//切换场景后
        this.isflag = true;
        director.emit("playLoad");
    }

}


