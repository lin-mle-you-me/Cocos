import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Camera')
export class Camera extends Component {
    protected onLoad(): void {
        director.addPersistRootNode(this.node);
    }
}


