function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

/** Page header: greeting + today's date. Purely presentational. */
export function DashboardHeader({ name }) {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex flex-col gap-1">
      <h1 className="font-display text-2xl font-medium text-ink sm:text-3xl">
        {getGreeting()}
        {name ? `, ${name.split(" ")[0]}` : ""}
      </h1>
      <p className="text-sm text-slate-light">{today} · Here's where things stand.</p>
    </div>
  );
}
