import { CuteRobot } from "@/components/illustrations/cute-robot";

export function RobotBuddy() {
  return (
    <div className="relative mx-auto w-full max-w-[240px]">
      <div className="absolute -inset-6 rounded-full bg-emerald-200/50 blur-3xl" />
      <div className="relative rounded-[28px] border border-emerald-200 bg-white/90 p-5 shadow-soft">
        <div className="mx-auto w-fit rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold text-emerald-200">Teman Tenang</div>
        <div className="mt-2">
          <CuteRobot />
        </div>
        <p className="mt-1 text-center text-sm font-semibold text-zinc-700">Siap dengerin cerita kamu hari ini.</p>
      </div>
    </div>
  );
}
