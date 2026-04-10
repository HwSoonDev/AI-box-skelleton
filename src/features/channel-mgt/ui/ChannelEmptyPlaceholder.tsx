type ChannelEmptyPlaceholderProps = {
  title: string;
};

export function ChannelEmptyPlaceholder({ title }: ChannelEmptyPlaceholderProps) {
  return (
    <section className="w-full min-w-0 rounded-[28px] border border-white/8 bg-[#0b0b0b] px-7 py-7 shadow-2xl shadow-black/30">
      <div className="mb-7">
        <h2 className="text-[20px] font-semibold text-white">{title}</h2>
      </div>
      <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-dashed border-white/12 bg-[#090909]/90 px-6 py-16">
        <p className="text-center text-sm text-white/45">콘텐츠가 없습니다.</p>
      </div>
    </section>
  );
}
