import { _decorator, Component, director, Node } from 'cc';
import { TransitionView } from './TransitionView';
const { ccclass, property } = _decorator;

@ccclass('T')
export class T extends Component {
    protected start(): void {
        this.scheduleOnce(() => { TransitionView.Instance.loadScene("MainScene") }, 4);
    }
}


