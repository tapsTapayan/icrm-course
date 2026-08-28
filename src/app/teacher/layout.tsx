import { TeacherAuthGate } from "@/components/layout/TeacherAuthGate";

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return <TeacherAuthGate>{children}</TeacherAuthGate>;
}
