import { Header } from "@/components/layout/Header";
import { QuestForm } from "@/components/admin/QuestForm";

export default function NewQuestPage() {
    return (
        <div className="min-h-screen pb-24">
            <Header title="New Quest" showBack />
            <main className="p-4 max-w-lg mx-auto">
                <QuestForm />
            </main>
        </div>
    );
}
