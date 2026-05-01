import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('MBK')
export class MBK extends Component {
    _Time: number = 0;//当前时间;
    protected start(): void {
        console.log(Date.now())
    }

    update(deltaTime: number) {

    }
}


