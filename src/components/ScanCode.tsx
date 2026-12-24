import { useEffect, useState } from 'react';
import { BOOTH } from '../config/booth';

// 只有展覽模式會下載，而且一開頁就先抓，之後斷網也能顯示 / booth only, fetched up front so it works offline later
const lib = BOOTH ? import('qrcode-generator').then((m) => m.default).catch(() => null) : null;

/** 給客人用自己手機掃的 QR code。一定是白底黑碼，四周留 4 格空白才好掃 / black on white with a 4-module margin */
export function ScanCode({ value, label }: { value: string; label: string }) {
  const [code, setCode] = useState<{ size: number; path: string } | null>(null);

  useEffect(() => {
    let live = true;
    void lib?.then((qrcode) => {
      if (!qrcode || !live) return;
      const qr = qrcode(0, 'L'); // 內容多，用最低糾錯換取較大的格子 / long text: larger modules scan better than extra correction
      // 中文在網址裡是一長串 %E4%BD…，用「大寫英數」模式存可省約三成，格子才夠大
      // Chinese becomes long %E4%BD… runs; alphanumeric mode stores those in about a third less space
      for (const part of value.split(/([0-9A-Z%.\-]{16,})/)) if (part) qr.addData(part, /^[0-9A-Z%.\-]{16,}$/.test(part) ? 'Alphanumeric' : 'Byte');
      qr.make();
      const n = qr.getModuleCount();
      let path = '';
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) path += `M${x + 4} ${y + 4}h1v1h-1z`;
      setCode({ size: n + 8, path });
    });
    return () => { live = false; };
  }, [value]);

  return (
    <div className="aspect-square w-full max-w-[280px] shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-white">
      {code && (
        <svg role="img" aria-label={label} viewBox={`0 0 ${code.size} ${code.size}`} className="block h-full w-full" shapeRendering="crispEdges">
          <path d={code.path} fill="#000" />
        </svg>
      )}
    </div>
  );
}
