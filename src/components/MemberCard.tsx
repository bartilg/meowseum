import { TIERS, tierIndex } from "@/game/data";
import type { Save } from "@/game/store";
import { Avatar } from "./Avatar";

export function MemberCard({ save, skin = save.skin, stickers = save.stickers }: { save: Save; skin?: string; stickers?: string[] }) {
  const tier = TIERS[tierIndex(save.xp)];
  return (
    <div className={`member-card skin-${skin}`}>
      <div className="card-shine" />
      <div className="flex items-start justify-between relative z-10">
        <div>
          <div className="font-display text-xs tracking-widest opacity-80">UNDER-THE-COUNTER CLUB</div>
          <div className="font-display text-2xl leading-none">MEOWSEUM</div>
          <div className="font-jp text-[10px] opacity-80">ねこ博物館 ∞ 秘密会員</div>
        </div>
        <div className="tier-chip" style={{ background: tier.color }}>
          {tier.name}
        </div>
      </div>
      <div className="flex items-end gap-3 relative z-10 mt-1">
        <div className="card-photo">
          <Avatar look={save} size={78} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-display text-lg leading-tight truncate">{save.name || "???"}</div>
          <div className="text-xs italic opacity-90 truncate">“{save.title}”</div>
          <div className="font-mono text-xs mt-1 tracking-widest">No. {save.memberNo}</div>
          <div className="text-[10px] font-bold">VISITS {save.visits} · XP {save.xp}</div>
        </div>
      </div>
      <div className="absolute right-3 bottom-2 z-10 flex gap-1 text-2xl">
        {stickers.map((s) => (
          <span key={s} className="sticker">
            {s}
          </span>
        ))}
      </div>
      <div className="card-stripe" />
    </div>
  );
}
