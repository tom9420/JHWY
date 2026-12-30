import * as cc from 'cc';
import { mount } from './SouthStreet';

const maps = ['market', 'hero', 'npc', 'ui', 'attack'] as const;

function loadImage(name: string): Promise<cc.ImageAsset> {
    return new Promise((resolve, reject) => {
        const timer = window.setTimeout(() => reject(new Error('Image timeout')), 30000);
        cc.resources.load('street/' + name, cc.ImageAsset, (error, asset) => {
            window.clearTimeout(timer);
            if (error || !asset) reject(error || new Error('Missing image'));
            else resolve(asset);
        });
    });
}

function pixels(image: cc.ImageAsset): CanvasImageSource {
    // Web image decoding may return an ImageBitmap instead of an HTMLImageElement.
    const source = image.nativeAsset ?? image.data;
    if ((source instanceof HTMLImageElement || source instanceof HTMLCanvasElement ||
        (typeof ImageBitmap !== 'undefined' && source instanceof ImageBitmap)) &&
        source.width > 0 && source.height > 0) return source;
    throw new Error('Unsupported image source');
}

@cc._decorator.ccclass('JhwyBoot')
export class Boot extends cc.Component {
    private world: ReturnType<typeof mount> | null = null;
    private readonly assetsHeld: cc.ImageAsset[] = [];
    private notice: HTMLElement | null = null;
    private closed = false;

    protected start(): void {
        if (typeof document === 'undefined') {
            cc.error('JhwyBoot requires the H5 host.');
            return;
        }
        this.startStreet().catch(() => this.fail());
    }

    private async startStreet(): Promise<void> {
        const panel = document.createElement('section');
        this.notice = panel;
        panel.setAttribute('role', 'status');
        panel.style.cssText = 'position:fixed;inset:0;display:grid;place-content:center;gap:18px;' +
            'background:#182927;color:#fff2ce;font:18px serif;text-align:center;z-index:8';
        document.body.appendChild(panel);
        const sources: CanvasImageSource[] = [];
        // Decode one sheet at a time to limit peak memory on mobile browsers.
        for (const name of maps) {
            panel.textContent = '福州南街　' + (sources.length + 1) + ' / ' + maps.length;
            const image = await loadImage(name);
            if (this.closed || !cc.isValid(this, true)) return;
            image.addRef();
            this.assetsHeld.push(image);
            sources.push(pixels(image));
        }
        this.world = mount(this.node, cc, sources);
        panel.remove();
        this.notice = null;
    }

    protected update(dt: number): void {
        if (!this.world) return;
        try {
            this.world.frame(Math.min(dt, 0.1));
        } catch {
            this.fail();
        }
    }

    private release(): void {
        this.world?.dispose();
        this.world = null;
        for (const image of this.assetsHeld.splice(0)) image.decRef();
    }

    private fail(): void {
        if (this.closed || !cc.isValid(this, true)) return;
        this.release();
        const panel = this.notice ?? document.createElement('section');
        this.notice = panel;
        panel.setAttribute('role', 'alert');
        panel.style.cssText = 'position:fixed;inset:0;display:grid;place-content:center;gap:18px;' +
            'background:#182927;color:#fff2ce;font:18px serif;text-align:center;z-index:8';
        panel.textContent = '南街加载中断，请检查网络后重试。';
        const retry = document.createElement('button');
        retry.textContent = '重新载入';
        retry.style.cssText = 'min-height:48px;font:inherit;color:#182927;background:#fff2ce';
        retry.onclick = () => window.location.reload();
        panel.appendChild(retry);
        document.body.appendChild(panel);
    }

    protected onDestroy(): void {
        this.closed = true;
        this.notice?.remove();
        this.notice = null;
        this.release();
    }
}
