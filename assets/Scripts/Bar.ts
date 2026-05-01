import { _decorator, Component, Node, NodeEventType, Sprite } from 'cc';
import { TransitionView } from './TransitionView';
import { AudioMgr } from './AudioMgr';
const { ccclass, property } = _decorator;

@ccclass('Bar')
export class Bar extends Component {
    @property({ tooltip: "每一帧的速度" })
    speed: number = 0;

    bar?: Sprite = null;
    protected start(): void {
        this.bar = this.node.getComponent(Sprite);
        if (!this.bar) {
            return console.error("This is a !bar");
        }
    }

    update(deltaTime: number) {
        if (!TransitionView.Instance) return;
        //isflag:false 还没到加载场景
        if (this.bar.fillRange >= 1 || !TransitionView.Instance.isflag) return;
        this.bar.fillRange += this.speed * deltaTime;
        if (this.bar.fillRange >= 1) {
            this.bar.fillRange = 1;
            TransitionView.Instance.loadScene("MainScene");
        }
    }
}


