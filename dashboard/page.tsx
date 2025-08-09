import AuthGuard from "@/components/auth/auth-guard";
import Header from "@/components/header";
import AiTutor from "@/components/ai-tutor";
import Footer from "@/components/footer";
import { useAuth } from "@/hooks/use-auth";

function DashboardContent() {
  const { user } = useAuth();
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <div className="container py-8">
            <h1 className="text-3xl font-bold font-headline mb-2">Welcome back, {user?.name.split(' ')[0]}!</h1>
            <p className="text-muted-foreground mb-8">Ready to supercharge your learning today?</p>
        </div>
        <AiTutor />
      </main>
      <Footer />
    </div>
  );
}


export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
}
