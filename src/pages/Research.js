import React from "react";

const Research = () => {
  const memberBenefits = [
    {
      title: "Paid Research Opportunities",
      description: "Receive guaranteed honorariums for participating in expert perceptual rating panels and diagnostic validation studies."
    },
    {
      title: "Early Access to CEUs",
      description: "Gain priority registration and early access to new CMSF continuing education courses and specialized training modules."
    },
    {
      title: "Case Library Contributions",
      description: "Contribute to the national library of motor speech evaluations. Help build the corpus used to train the next generation of SLPs."
    },
    {
      title: "Professional Growth",
      description: "Participate in exclusive clinician-researcher roundtables, case deep-dives, and tool feedback sessions."
    }
  ];

  const currentInitiatives = [
    {
      id: "case-library",
      title: "Motor Speech Case Library",
      description: "We are currently seeking clinicians to record and securely upload routine motor speech evaluations to build a national audiovisual corpus."
    },
    {
      id: "pattern-validation",
      title: "Feature Pattern Validation",
      description: "Help us refine diagnostic accuracy by identifying CMSF speech feature patterns across diverse neurological conditions."
    },
    {
      id: "pediatric-abi",
      title: "Pediatric Brain Injury Focus",
      description: "Specialized initiatives targeting the identification of speech features in children with acquired brain injuries (ABI)."
    }
  ];

  return (
    <div className="p-4 md:p-10 max-w-5xl mx-auto min-h-screen bg-white font-sans text-slate-900 text-left">
      
      {/* 1. NETWORK VISION */}
      <div className="mb-12 border-b-2 border-slate-100 pb-10">
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 uppercase tracking-tighter leading-none">
          Join the <span className="text-emerald-600">CMSF Clinician Network</span>
        </h1>
        <p className="text-xl text-slate-600 font-medium leading-relaxed max-w-3xl">
          The Colorado Motor Speech Lab invites SLPs and Clinical Fellows to join a global professional network dedicated to advancing the standard of care for motor speech disorders.
        </p>
      </div>

      {/* 2. CALL TO ACTION & ELIGIBILITY */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-20">
        <div className="lg:col-span-3 bg-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-xl flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-emerald-400">Join the Network</h2>
            <p className="text-slate-300 mb-8 font-medium leading-relaxed">
              One application covers everything. Approved members join the
              registry, are the first to be contacted for training and tool
              updates, and are pre-approved for the paid case-rating studies in
              the research portal. No account is needed to apply.
            </p>
          </div>
          <a
            href="https://cmsf-portal.vercel.app/apply"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-max px-10 py-5 bg-white text-slate-900 font-black uppercase text-sm rounded-2xl shadow-lg transition-all hover:bg-emerald-50 hover:scale-105 text-center"
          >
            Apply to Join the Network
          </a>
        </div>

        <div className="lg:col-span-2 bg-emerald-50 border-2 border-emerald-100 rounded-3xl p-8 flex flex-col">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-700 mb-6">Network Eligibility</h3>
          <ul className="space-y-4">
            <li className="flex gap-3 items-start">
              <svg className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-sm font-bold text-emerald-900">Current SLP (including CFs or equivalent)</p>
            </li>
            <li className="flex gap-3 items-start">
              <svg className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-sm font-bold text-emerald-900">SLP graduate students</p>
            </li>
            <li className="flex gap-3 items-start">
              <svg className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-sm font-bold text-emerald-900">Global Participation: Open to clinicians worldwide</p>
            </li>
          </ul>
        </div>
      </div>

      {/* 2b. RESEARCH PORTAL / PAID CASE RATING.
          Sits directly after the application card because the page should read
          in the order a clinician actually moves through: apply, get the
          approval email, create the account, rate cases. Approving an
          application pre-approves the email, so there is only ONE form here
          — do not reintroduce a second application on the portal side
          without changing this copy. */}
      <div className="mb-20 bg-white border-2 border-emerald-100 rounded-3xl p-8 md:p-10">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-700 mb-4">
          Research Portal · Paid Case Rating
        </h3>
        <p className="text-base text-slate-600 font-medium leading-relaxed max-w-3xl mb-8">
          Approved members rate recorded motor speech cases in the CMSF research
          portal and are paid <strong className="text-slate-900 font-black">$10 per case</strong>.
          Eight cases are available now — two adult cases first, then six
          pediatric cases — with more to follow.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 mb-10 max-w-3xl">
          {[
            "Open to licensed SLPs, clinical fellows, and SLP graduate students.",
            "Payment by gift card through Tangocard, sent weekly.",
            "Cases can be stopped and resumed across sittings, even mid-case.",
            "Expert notes and composite rater percentages are shared once enough raters finish.",
          ].map((fact, i) => (
            <div key={i} className="flex gap-3 items-start">
              <svg className="w-4 h-4 text-emerald-600 mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">{fact}</p>
            </div>
          ))}
        </div>

        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-600 mb-6">
          How Access Works
        </h4>
        <ol className="space-y-4 mb-10 max-w-3xl">
          {[
            "Apply using the application above. It is open to anyone \u2014 no account needed.",
            "We review your application. Please watch your spam or quarantine folder for our reply.",
            "If you are approved, you will be emailed a link to create your account. Your email address is pre-approved at the same time.",
            "Create your account with the same email address you applied with and confirm it. The cases open immediately \u2014 there is no second application.",
          ].map((step, i) => (
            <li key={i} className="flex gap-4 items-start">
              <span className="shrink-0 w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-700 text-xs font-black flex items-center justify-center">
                {i + 1}
              </span>
              <p className="text-sm text-slate-600 font-medium leading-relaxed pt-1">
                {step}
              </p>
            </li>
          ))}
        </ol>

        <div className="flex flex-col md:flex-row gap-4 md:items-center">
          <a
            href="https://cmsf-portal.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full md:w-max px-10 py-5 bg-emerald-600 text-white font-black uppercase text-sm rounded-2xl shadow-lg transition-all hover:bg-emerald-700 text-center"
          >
            Sign in to the portal
          </a>
          <p className="text-xs text-slate-500 font-bold leading-relaxed">
            Already approved? Sign in above. Questions:{" "}
            <a href="mailto:help@cmsf.info" className="text-emerald-700 hover:underline">help@cmsf.info</a>
            {" "}or{" "}
            <a href="mailto:allison.hilger@colorado.edu" className="text-emerald-700 hover:underline">allison.hilger@colorado.edu</a>
          </p>
        </div>
      </div>

      {/* 3. MEMBER BENEFITS GRID */}
      <div className="mb-24">
        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-600 mb-10">Member Benefits</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {memberBenefits.map((benefit, i) => (
            <div key={i} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 flex gap-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-black uppercase text-slate-900 mb-2 tracking-wide">{benefit.title}</h4>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. CURRENT INITIATIVES */}
      <div className="mb-24 border-t-2 border-slate-50 pt-20">
        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-600 mb-10">Current Initiatives</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {currentInitiatives.map((item) => (
            <div key={item.id} className="p-8 bg-white border-2 border-slate-100 rounded-3xl hover:border-sky-100 transition-all">
              <h4 className="text-lg font-black text-slate-900 mb-4 leading-tight uppercase tracking-tight">{item.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed font-medium mb-6">{item.description}</p>
              {item.id === "case-library" && (
                <a href="mailto:allison.hilger@colorado.edu" className="text-xs font-black text-sky-600 hover:underline uppercase tracking-widest">
                  Inquire about recordings →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 5. PRIVACY & IRB */}
      <footer className="mt-20 p-10 bg-slate-900 rounded-[40px] text-white overflow-hidden relative">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
          <div className="max-w-md">
            <h4 className="text-emerald-400 font-black uppercase text-xs tracking-[0.2em] mb-4">Privacy & Ethics</h4>
            <p className="text-slate-600 text-sm font-medium leading-relaxed italic">
              Research participation is voluntary and overseen by the University of Colorado IRB. All mailing list data is stored securely and used exclusively for CMSF Network communications.
            </p>
          </div>
          <div className="shrink-0">
            <p className="text-sm font-black uppercase tracking-widest">Colorado Motor Speech Lab</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-tighter">University of Colorado Boulder</p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Research;
