"use client";

import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { Calendar, Mail, Home, Users, LogOut } from "lucide-react";

export default function AdminDashboardPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/admin/login");
    }
  }, [session, isPending, router]);

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-manor-stone-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-manor-olive mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-manor-stone-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-serif font-bold text-manor-stone-900">
              Admin Dashboard
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{session.user.email}</span>
              <button
                onClick={() => {
                  // TODO: Implement sign out
                  router.push("/admin/login");
                }}
                className="text-sm text-manor-olive hover:underline flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Quick Stats Cards */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-manor-stone-900">Bookings</h3>
              <Calendar className="w-6 h-6 text-manor-olive" />
            </div>
            <p className="text-3xl font-bold text-manor-stone-900 mb-2">12</p>
            <p className="text-sm text-gray-500">This month</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-manor-stone-900">Messages</h3>
              <Mail className="w-6 h-6 text-manor-olive" />
            </div>
            <p className="text-3xl font-bold text-manor-stone-900 mb-2">5</p>
            <p className="text-sm text-gray-500">Unread</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-manor-stone-900">Rooms</h3>
              <Home className="w-6 h-6 text-manor-olive" />
            </div>
            <p className="text-3xl font-bold text-manor-stone-900 mb-2">5</p>
            <p className="text-sm text-gray-500">Active listings</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-manor-stone-900">Reviews</h3>
              <Users className="w-6 h-6 text-manor-olive" />
            </div>
            <p className="text-3xl font-bold text-manor-stone-900 mb-2">48</p>
            <p className="text-sm text-gray-500">Total reviews</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card p-8">
          <h2 className="text-2xl font-serif font-bold text-manor-stone-900 mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/admin/bookings"
              className="btn-primary text-center"
            >
              Manage Bookings
            </Link>
            <Link
              href="/admin/messages"
              className="btn-secondary text-center"
            >
              View Messages
            </Link>
            <Link
              href="/admin/content"
              className="btn-tertiary text-center"
            >
              Edit Content
            </Link>
          </div>
        </div>

        {/* Recent Activity Placeholder */}
        <div className="card p-8 mt-8">
          <h2 className="text-2xl font-serif font-bold text-manor-stone-900 mb-6">
            Recent Activity
          </h2>
          <p className="text-gray-600">Recent bookings and messages will appear here.</p>
        </div>
      </main>
    </div>
  );
}
