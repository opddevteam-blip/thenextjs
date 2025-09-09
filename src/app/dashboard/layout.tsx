import DashboardHeader from '@/components/DashboardHeader';
import DashboardSidebar from '@/components/DashboardSidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content Wrapper */}
      <div className="flex flex-col min-h-screen lg:pl-64">
        {/* Header - Fixed at top */}
        <div className="sticky top-0 z-10 flex-shrink-0">
          <DashboardHeader />
        </div>

        {/* Main Content Area - Centered with max-width */}
        <div className="flex-1 flex justify-center">
          <main className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
