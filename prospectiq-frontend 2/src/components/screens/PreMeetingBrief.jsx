import { useParams } from 'react-router-dom';
import { acmeFinancial } from '../../data/mockData';
import PersonCard from '../common/PersonCard';

const PreMeetingBrief = () => {
  const { companyId } = useParams();
  const company = acmeFinancial;
  const meeting = company.meetingContext;

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleString('en-IN', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTimeUntil = (isoString) => {
    const meetingTime = new Date(isoString);
    const now = new Date();
    const diff = meetingTime - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="min-h-screen bg-bg-secondary">
      {/* Blue Notification Banner */}
      <div className="bg-primary text-white py-3 px-6">
        <div className="flex items-center justify-center gap-2 text-sm">
          <span>⏰</span>
          <span className="font-medium">
            Meeting starts in {getTimeUntil(meeting.meetingDate)} — You're prepared!
          </span>
        </div>
      </div>

      <div className="p-6 max-w-7xl mx-auto">
        {/* Meeting Card */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-text-primary mb-2">{company.name}</h1>
              <div className="flex items-center gap-4 text-sm text-text-secondary">
                <div className="flex items-center gap-2">
                  <span>📅</span>
                  <span>{formatDate(meeting.meetingDate)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>⏱️</span>
                  <span>{meeting.duration} minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>👥</span>
                  <span>{meeting.attendees.length} attendees</span>
                </div>
              </div>
            </div>

            {/* Countdown */}
            <div className="text-center px-6 py-4 bg-primary-light rounded-lg">
              <div className="text-3xl font-bold text-primary">{getTimeUntil(meeting.meetingDate)}</div>
              <div className="text-xs text-text-secondary mt-1">until meeting</div>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-[65%_35%] gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* 5 Things to Know */}
            <section className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-bold text-text-primary mb-4">5 Things to Know Before You Walk In</h2>
              <div className="space-y-4">
                {company.keyInsights.slice(0, 3).map((insight, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary mb-1">{insight.title}</h3>
                      <p className="text-sm text-text-secondary">{insight.body}</p>
                    </div>
                  </div>
                ))}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">Active evaluation window</h3>
                    <p className="text-sm text-text-secondary">
                      Posted 2 compliance roles. COO wrote G2 review mentioning vendor evaluation. Buying signals strong.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                    5
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">Series B funded — budget approved</h3>
                    <p className="text-sm text-text-secondary">
                      ₹40 Cr raised last month for "technology infrastructure upgrade." Budget exists, timeline tight.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Meeting Objectives */}
            <section className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-bold text-text-primary mb-4">Meeting Objectives (In Order)</h2>
              <div className="space-y-3">
                {meeting.objectives.map((objective, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-sm text-text-primary">{objective}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* 5 Questions to Ask */}
            <section className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-bold text-text-primary mb-4">5 Questions to Ask</h2>
              <div className="space-y-4">
                {meeting.questions.map((question, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 text-success flex items-center justify-center font-bold">
                      Q{index + 1}
                    </div>
                    <p className="text-sm text-text-primary pt-1">{question}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Attendees */}
            <section className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-lg font-bold text-text-primary mb-4">Who's in the Room</h2>
              <div className="space-y-4">
                {meeting.attendees.map((attendee, index) => (
                  <PersonCard key={index} person={attendee} />
                ))}
              </div>
            </section>

            {/* Opening Line */}
            <section className="bg-primary-light border border-primary/20 rounded-lg p-6">
              <div className="text-xs font-semibold text-primary uppercase mb-3">💡 OPENING LINE</div>
              <p className="text-sm text-text-primary italic leading-relaxed">
                "{company.openingLine}"
              </p>
            </section>

            {/* Scores Recap */}
            <section className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="text-xs font-semibold text-text-secondary uppercase mb-4">QUICK RECAP</div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">ICP Score</span>
                  <span className="text-lg font-bold text-primary">{company.scores.icpScore}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">Critical Gaps</span>
                  <span className="text-lg font-bold text-danger">{company.scores.gapCount.critical}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">Deal Potential</span>
                  <span className="text-sm font-bold text-success">
                    ₹{(company.dealPotential.leakageMin / 100000).toFixed(1)}-
                    {(company.dealPotential.leakageMax / 100000).toFixed(1)}L
                  </span>
                </div>
              </div>
            </section>

            {/* Don't Do This */}
            <section className="bg-amber-50 border border-warning rounded-lg p-6">
              <div className="text-xs font-semibold text-warning uppercase mb-3">⚠️ DON'T DO THIS</div>
              <ul className="space-y-2">
                {meeting.dontDo.map((item, index) => (
                  <li key={index} className="text-sm text-text-primary flex items-start gap-2">
                    <span className="text-warning">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreMeetingBrief;
