import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import RiskBadge from '@/components/RiskBadge';
import type { RiskClassification } from '@/types/assessment';

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth');

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, credentials, practice_name')
    .eq('id', user.id)
    .single();

  const { data: assessments } = await supabase
    .from('assessments')
    .select('id, patient_id, status, classification, total_score, created_at')
    .order('created_at', { ascending: false })
    .limit(20);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Homebirth Risk Assessment</h1>
            <p className="text-sm text-gray-500">
              {profile?.full_name || user.email}
              {profile?.credentials && `, ${profile.credentials}`}
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/assessment"
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
            >
              New Assessment
            </Link>
            <form action="/api/auth/signout" method="POST">
              <button
                type="submit"
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
              >
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-2xl font-bold text-gray-900">{assessments?.length ?? 0}</p>
            <p className="text-sm text-gray-500">Total Assessments</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-2xl font-bold text-green-600">
              {assessments?.filter((a) => a.classification === 'LOW').length ?? 0}
            </p>
            <p className="text-sm text-gray-500">Low Risk</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-2xl font-bold text-yellow-600">
              {assessments?.filter((a) => a.classification === 'MODERATE' || a.classification === 'HIGH').length ?? 0}
            </p>
            <p className="text-sm text-gray-500">Moderate/High</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-2xl font-bold text-red-600">
              {assessments?.filter((a) => a.classification === 'NOT_RECOMMENDED').length ?? 0}
            </p>
            <p className="text-sm text-gray-500">Not Recommended</p>
          </div>
        </div>

        {/* Assessment List */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Assessments</h2>
          </div>

          {!assessments || assessments.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-gray-500 mb-4">No assessments yet.</p>
              <Link
                href="/assessment"
                className="text-blue-600 hover:text-blue-800 font-medium text-sm"
              >
                Start your first assessment
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {assessments.map((assessment) => (
                <div
                  key={assessment.id}
                  className="px-6 py-4 flex items-center justify-between hover:bg-gray-50"
                >
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{assessment.patient_id}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(assessment.created_at).toLocaleDateString()} &middot;
                      Score: {assessment.total_score ?? '—'}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {assessment.classification && (
                      <RiskBadge
                        classification={assessment.classification as RiskClassification}
                        size="sm"
                      />
                    )}
                    {assessment.status === 'in_progress' && (
                      <span className="text-xs text-gray-400 italic">In Progress</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
