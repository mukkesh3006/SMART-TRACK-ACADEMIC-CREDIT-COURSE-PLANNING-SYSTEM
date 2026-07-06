import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-paper px-6 text-center">
      <p className="font-display text-6xl font-semibold text-ink">404</p>
      <p className="text-slate">
        This page isn't on your transcript. Let's get you back on track.
      </p>
      <Link to="/dashboard">
        <Button variant="default">Back to Dashboard</Button>
      </Link>
    </div>
  );
}
