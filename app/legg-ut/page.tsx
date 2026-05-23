import { AppShell } from "@/components/AppShell";
import { PostRoundForm } from "@/components/PostRoundForm";

export default function LeggUtPage() {
  return (
    <AppShell title="Legg ut runde" subtitle="Inviter andre til å spille">
      <PostRoundForm />
    </AppShell>
  );
}
