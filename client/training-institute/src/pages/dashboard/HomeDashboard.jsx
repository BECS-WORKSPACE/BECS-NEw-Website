import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../../api';
import TeacherHome from './TeacherHome';
import AdminOverview from './AdminOverview';
import BorderedIcon from '../../components/common/BorderedIcon';
import {
  FiTrendingUp,
  FiBookOpen,
  FiCheckSquare,
  FiTarget,
  FiAward,
  FiVideo,
  FiZap,
  FiPlay,
  FiFileText,
  FiUsers
} from 'react-icons/fi';

const HomeDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    streak: 0,
    examReadiness: 0,
    syllabusCompletion: 0,
    questionsSolved: 0,
    accuracy: 0
  });
  const [loading, setLoading] = useState(true);

  const userRole = user?.role?.name || user?.role || user?.legacyRole || (user?.isAdmin ? 'admin' : 'student');

  const [myCourses, setMyCourses] = useState([]);
  const [dashboardSummary, setDashboardSummary] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (userRole !== 'student' && userRole !== 'Student') return;

        const [statsRes, coursesRes, summaryRes] = await Promise.all([
          api.get('/progress/dashboard').catch(() => ({ data: { success: false } })),
          api.get('/lms/my-courses').catch(() => ({ data: { success: false } })),
          api.get('/lms/dashboard-summary').catch(() => ({ data: { success: false } }))
        ]);

        if (statsRes.data?.success) {
          setStats(prev => ({ ...prev, ...statsRes.data.stats }));
        }
        if (summaryRes.data?.success) {
          setStats(prev => ({ ...prev, ...summaryRes.data.stats }));
          setDashboardSummary(summaryRes.data);
        }
        if (coursesRes.data?.success) {
          setMyCourses(coursesRes.data.myCourses);
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [userRole]);

  if (userRole === 'admin' || userRole === 'Admin') {
    return <AdminOverview />;
  }

  if (userRole === 'teacher' || userRole === 'Teacher') {
    return <TeacherHome />;
  }

  // Real Analytics Data based on Backend
  const { streak, examReadiness, syllabusCompletion, questionsSolved, accuracy } = stats;

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Loading dashboard...</div>;
  }
  const testsCompleted = stats.testsCompleted || 18;
  const averageScore = accuracy || stats.averageScore || 82;
  const attendance = 94;

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '40px' }}>

      {/* 1. Welcome Banner & Streak (Top Row) */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '24px', '@media (max-width: 900px)': { gridTemplateColumns: '1fr' } }}>

        {/* Welcome Card */}
        <div style={{ background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', borderRadius: '24px', padding: '32px', color: 'white', position: 'relative', overflow: 'hidden', boxShadow: '0 10px 30px rgba(15,23,42,0.15)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', top: '-100px', right: '-50px', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(0,0,0,0) 70%)', borderRadius: '50%' }}></div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{ fontSize: '2.2rem', fontFamily: 'Outfit', fontWeight: 800, margin: '0 0 8px 0' }}>
              Welcome back, {user?.name?.split(' ')[0]}! 👋
            </h2>

            {myCourses.length === 0 ? (
              // STATE A: Enrolled, no course
              <>
                <div style={{ display: 'inline-block', padding: '6px 12px', background: 'rgba(16, 185, 129, 0.2)', color: '#10b981', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 700, marginBottom: '16px' }}>
                  ENROLLMENT ACTIVE
                </div>
                <p style={{ color: '#cbd5e1', fontSize: '1.1rem', margin: '0 0 24px 0', maxWidth: '80%' }}>
                  You haven't purchased a course yet. Purchase a course subscription to start learning.
                </p>
                <button onClick={() => navigate('/courses')} className="btn-tech btn-tech--solid btn-tech--lg">
                  Browse Courses
                </button>
              </>
            ) : myCourses[0].status === 'expired' ? (
              // STATE C: Expired
              <>
                <div style={{ display: 'inline-block', padding: '6px 12px', background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 700, marginBottom: '16px' }}>
                  SUBSCRIPTION EXPIRED
                </div>
                <p style={{ color: '#cbd5e1', fontSize: '1.1rem', margin: '0 0 24px 0', maxWidth: '80%' }}>
                  Your access to {myCourses[0].course.title} has expired. Renew your subscription to restore access and continue learning.
                </p>
                <button onClick={() => navigate('/dashboard/my-courses')} className="btn-tech btn-tech--solid btn-tech--lg">
                  Renew Subscription
                </button>
              </>
            ) : (
              // STATE B: Active Course
              <>
                <div style={{ display: 'inline-block', padding: '6px 12px', background: 'rgba(16, 185, 129, 0.2)', color: '#10b981', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 700, marginBottom: '16px' }}>
                  SUBSCRIPTION ACTIVE
                </div>
                <p style={{ color: '#cbd5e1', fontSize: '1.1rem', margin: '0 0 24px 0', maxWidth: '80%' }}>
                  {myCourses[0].lastAccessedLesson ? (
                    <>You were learning: <strong>{myCourses[0].lastAccessedLesson.title}</strong></>
                  ) : (
                    <>Ready to start your journey in <strong>{myCourses[0].course.title}</strong>?</>
                  )}
                </p>
                <button
                  onClick={() => {
                    if (myCourses[0].lastAccessedLesson) {
                      navigate(`/dashboard/learn/${myCourses[0].course._id}?lesson=${myCourses[0].lastAccessedLesson.id}`);
                    } else {
                      navigate(`/dashboard/learn/${myCourses[0].course._id}`);
                    }
                  }}
                  className="btn-tech btn-tech--solid btn-tech--lg"
                >
                  Continue Learning
                </button>
              </>
            )}
          </div>
        </div>

        {/* Gamification / Streak Widget */}
        <div style={{ background: '#ffffff', borderRadius: '24px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem', fontWeight: 600, textTransform: 'uppercase' }}>Study Streak</p>
              <h3 style={{ margin: '4px 0 0 0', fontSize: '2.2rem', color: 'var(--navy)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>{streak} Days</span>
                <BorderedIcon icon={FiZap} size="xs" variant="rounded" color="warning" />
              </h3>
            </div>
            <BorderedIcon icon={FiTarget} size="lg" variant="circle" color="warning" />
          </div>
        </div>
      </div>

      {/* 2. Key Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '24px' }}>
        {[
          { label: 'Exam Readiness', value: `${examReadiness}/100`, icon: FiTrendingUp, color: 'success' },
          { label: 'Syllabus Completion', value: `${syllabusCompletion}%`, icon: FiBookOpen, color: 'info' },
          { label: 'Questions Solved', value: questionsSolved, icon: FiCheckSquare, color: 'primary' },
          { label: 'Tests Completed', value: testsCompleted, icon: FiTarget, color: 'warning' },
          { label: 'Average Score', value: `${averageScore}%`, icon: FiAward, color: 'danger' },
          { label: 'Live Attendance', value: `${attendance}%`, icon: FiVideo, color: 'info' }
        ].map(stat => (
          <div key={stat.label} style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <BorderedIcon icon={stat.icon} size="md" variant="rounded" color={stat.color} />
            <div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>{stat.label}</p>
              <h4 style={{ margin: '4px 0 0 0', fontSize: '1.25rem', color: '#1e293b', fontWeight: 800 }}>{stat.value}</h4>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Continue Learning & Upcoming Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>

        {/* Continue Learning */}
        <div style={{ background: '#ffffff', borderRadius: '24px', padding: '32px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '1.4rem', color: 'var(--navy)', margin: '0 0 24px 0', fontWeight: 700 }}>Continue Learning</h3>
          {dashboardSummary?.continueLearning ? (
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center', background: '#f8fafc', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
              <div style={{ width: '120px', height: '80px', background: '#e2e8f0', borderRadius: '12px', flexShrink: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1635070041078-e363dbe005cb)', backgroundSize: 'cover' }}></div>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: '0.8rem', color: '#3b82f6', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>{dashboardSummary.continueLearning.courseTitle} • {dashboardSummary.continueLearning.chapterTitle}</span>
                <h4 style={{ margin: '8px 0', fontSize: '1.1rem', color: '#1e293b', fontWeight: 700 }}>{dashboardSummary.continueLearning.lessonTitle}</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ flex: 1, height: '6px', background: '#cbd5e1', borderRadius: '3px' }}>
                    <div style={{ width: `${dashboardSummary.continueLearning.progress}%`, height: '100%', background: '#3b82f6', borderRadius: '3px' }}></div>
                  </div>
                  <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>{dashboardSummary.continueLearning.progress}%</span>
                </div>
              </div>
              <button
                onClick={() => navigate(`/dashboard/learn/${dashboardSummary.continueLearning.courseId}?lesson=${dashboardSummary.continueLearning.lessonId}`)}
                style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#3b82f6', color: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(59,130,246,0.4)' }}
                aria-label="Resume Lesson"
              >
                <FiPlay size={20} />
              </button>
            </div>
          ) : (
            <div style={{ padding: '20px', background: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0', textAlign: 'center', color: '#64748b' }}>
              No recent activity. Start a course from My Courses to see it here!
            </div>
          )}
        </div>

        {/* Schedule */}
        <div style={{ background: '#ffffff', borderRadius: '24px', padding: '32px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '1.2rem', color: 'var(--navy)', margin: '0 0 24px 0', fontWeight: 700 }}>Upcoming</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Live Class */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <BorderedIcon icon={FiVideo} size="sm" variant="rounded" color="danger" />
              <div>
                <h5 style={{ margin: 0, fontSize: '1rem', color: '#1e293b', fontWeight: 600 }}>Physics Mechanics Live</h5>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#64748b' }}>Today, 4:00 PM</p>
              </div>
            </div>

            {/* Mock Test */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <BorderedIcon icon={FiFileText} size="sm" variant="rounded" color="warning" />
              <div>
                <h5 style={{ margin: 0, fontSize: '1rem', color: '#1e293b', fontWeight: 600 }}>Weekly Full Mock Test</h5>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#64748b' }}>Sunday, 10:00 AM</p>
              </div>
            </div>

            {/* Mentorship */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <BorderedIcon icon={FiUsers} size="sm" variant="rounded" color="success" />
              <div>
                <h5 style={{ margin: 0, fontSize: '1rem', color: '#1e293b', fontWeight: 600 }}>Mentor Check-in</h5>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#64748b' }}>Friday, 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HomeDashboard;
