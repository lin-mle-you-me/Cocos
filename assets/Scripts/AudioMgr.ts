import { _decorator, AudioClip, AudioSource, CCString, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('AudioItem')
export class AudioItem {
    @property({ type: CCString, tooltip: "音效key" })
    key: string = "";
    @property({ type: AudioClip, tooltip: "拖入音频文件" })
    clip: AudioClip | null = null;
}
@ccclass('AudioMgr')
export class AudioMgr extends Component {
    private static _instance: AudioMgr = null!;
    public static get Instance() {
        return this._instance;
    }

    @property({
        type: [AudioItem], tooltip: "音频配置,每一个key对应一个音效,方便后期维护添加key播放"
    })
    audioList: AudioItem[] = [];


    //hash存储
    map: Map<string, AudioClip> = new Map();
    //背景音乐专用
    bgmAudio: AudioSource = null;
    //音效专用
    sfxAudio: AudioSource = null;

    protected onLoad(): void {
        if (AudioMgr._instance) {
            this.node.destroy();
            return;
        }
        AudioMgr._instance = this;
        director.addPersistRootNode(this.node);
        this.init();//异步加载+二段构造
    }
    protected init(): void {
        this.audioList.forEach(item => {
            this.map.set(item.key, item.clip);
        })

        this.bgmAudio = this.node.addComponent(AudioSource);
        this.sfxAudio = this.node.addComponent(AudioSource);
    }
    public playSFX(key: string) {
        if (this.map.has(key)) {
            this.sfxAudio.playOneShot(this.map.get(key));
            console.log('y');
        } else {
            console.log("!");
        }
    }
    public playBGM(key: string) {
        if (this.map.has(key)) {
            this.bgmAudio.stop();
            this.bgmAudio.clip = this.map.get(key);
            this.bgmAudio.loop = true;
            this.bgmAudio.play();
        }
    }
}


