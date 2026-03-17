export function ProgressRail({ activeStage }: { activeStage: 1 | 2 | 3 }) {
  const progressWidth = activeStage === 1 ? "0%" : activeStage === 2 ? "50%" : "100%";

  return (
    <div className="mx-auto mt-12 w-full max-w-[820px] px-6">
      <div className="relative h-8">
        <span className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-black/35" />
        <span
          className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-black transition-[width] duration-300"
          style={{ width: progressWidth }}
        />
        {[0, 50, 100].map((left, index) => {
          const nodeStage = (index + 1) as 1 | 2 | 3;
          const isActive = nodeStage <= activeStage;

          return (
            <span
              key={left}
              className={`absolute top-1/2 h-8 w-8 -translate-y-1/2 rounded-full border border-black/75 transition ${
                isActive ? "bg-black" : "bg-[#efefef]"
              }`}
              style={{ left: `calc(${left}% - 1rem)` }}
            />
          );
        })}
      </div>
    </div>
  );
}
