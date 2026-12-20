import type { SectionHeaderProps } from "../../types/richContent";

export function SectionHeader({title, subTitle}: SectionHeaderProps) {
    return(
        <div className="border-b border-zinc-200 pb-2 pt-4">
            <h2 className="text-xl font-bold text-zinc-900">
                {title}
            </h2>
            {subTitle && <p className="text-sm text-zinc-600">{subTitle}</p>}
        </div>
    );
}