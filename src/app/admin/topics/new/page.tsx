import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { TopicForm } from "@/components/admin/TopicForm";

export const dynamic = "force-dynamic";

export default function NewTopic() {
  return (
    <>
      <AdminTopbar subtitle="Topics / New" />
      <TopicForm />
    </>
  );
}
