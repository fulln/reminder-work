export interface TimeRailProps {
  readonly activeStep?: "defined" | "scheduled" | "completed";
  readonly locale?: "en" | "zh-CN";
}

export function TimeRail({
  activeStep = "defined",
  locale = "en",
}: TimeRailProps) {
  const isZh = locale === "zh-CN";
  return (
    <ol
      className="time-rail"
      aria-label={isZh ? "提醒创建进度" : "Reminder progress"}
    >
      <li aria-current={activeStep === "defined" ? "step" : undefined}>
        <span className="rail-node is-active" aria-hidden="true" />
        <span className="visually-hidden">{isZh ? "已定义" : "Defined"}</span>
      </li>
      <li className="rail-line" aria-hidden="true" />
      <li aria-current={activeStep === "completed" ? "step" : undefined}>
        <span className="rail-node" aria-hidden="true" />
        <span className="visually-hidden">
          {isZh ? "已确认" : "Acknowledged"}
        </span>
      </li>
    </ol>
  );
}
