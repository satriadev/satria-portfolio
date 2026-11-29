type MetricProps = {
  value: string;
  label: string;
  hint?: string;
};

export function Metric({ value, label, hint }: MetricProps) {
  return (
    <span className="mb-3 mr-3 inline-flex min-w-40 flex-col rounded-md border border-border-default bg-bg-subtle px-4 py-3 align-top">
      <span className="text-2xl font-semibold leading-tight text-fg-default">{value}</span>
      <span className="text-xs font-medium text-fg-muted">{label}</span>
      {hint ? <span className="mt-0.5 text-xs text-fg-muted">{hint}</span> : null}
    </span>
  );
}
