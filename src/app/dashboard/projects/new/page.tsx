import { NewProjectForm } from '@/components/new-project-form';

export default function NewProjectPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">ایجاد پروژه جدید</h1>
      </div>
      <NewProjectForm />
    </div>
  );
}
