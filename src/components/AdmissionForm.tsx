import { useState, type FormEvent } from 'react';

interface AdmissionFormProps {
  variant?: 'homepage' | 'admissions';
  idPrefix?: string;
}

export function AdmissionForm({ variant = 'homepage', idPrefix = 'admission' }: AdmissionFormProps) {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [gradeStage, setGradeStage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    studentName: string;
    gradeStage: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const digitsOnly = mobile.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setErrorMsg('Please enter a valid 10-digit mobile number so our office can reach you.');
      return;
    }

    if (!studentName.trim() || !gradeStage) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setSubmittedRecord({
      studentName: studentName.trim(),
      gradeStage,
    });
    setStudentName('');
    setParentName('');
    setMobile('');
    setGradeStage('');
  };

  const isAdmissionsPage = variant === 'admissions';

  return (
    <form
      id={`${idPrefix}-form`}
      onSubmit={handleSubmit}
      className="p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md md:gap-gutter-lg"
    >
      <div className="flex flex-col gap-gutter-xs">
        {isAdmissionsPage ? (
          <>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface">
              Book a Campus Visit or Request Callback
            </h2>
            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
              Register your interest for admissions starting 1st April 2027. Our Nalchha office will
              confirm your campus visit slot.
            </p>
          </>
        ) : (
          <>
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              Request an Admissions Callback
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Fill in the details below and our Nalchha school office will contact you.
            </p>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs w-full">
          <span className="font-body text-label-lg text-light-on-surface">Student Full Name</span>
          <input
            type="text"
            required
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="e.g., Aarav Patidar"
            className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none font-body text-body-md transition-colors duration-state-change"
          />
        </label>

        <label className="flex flex-col gap-gutter-xs w-full">
          <span className="font-body text-label-lg text-light-on-surface">Parent / Guardian Name</span>
          <input
            type="text"
            required
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            placeholder="e.g., Rajesh Patidar"
            className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none font-body text-body-md transition-colors duration-state-change"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs w-full">
          <span className="font-body text-label-lg text-light-on-surface">Parent Mobile Number</span>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="material-symbols-outlined absolute left-gutter-md text-light-outline text-title-md pointer-events-none"
            >
              call
            </span>
            <input
              type="tel"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder={isAdmissionsPage ? '+91 98938 82609' : '+91 98260 00000'}
              inputMode="numeric"
              className="w-full pl-10 pr-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none font-body text-body-md tabular-nums transition-colors duration-state-change"
            />
          </div>
        </label>

        <label className="flex flex-col gap-gutter-xs w-full">
          <span className="font-body text-label-lg text-light-on-surface">Class Applying For</span>
          <select
            required
            value={gradeStage}
            onChange={(e) => setGradeStage(e.target.value)}
            className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none font-body text-body-md transition-colors duration-state-change"
          >
            <option value="">Select grade stage</option>
            <option value="Kindergarten (Nursery / LKG / UKG)">
              Kindergarten (Nursery / LKG / UKG)
            </option>
            <option value="Primary (Class I – V)">Primary (Class I – V)</option>
            <option value="Middle (Class VI – VIII)">Middle (Class VI – VIII)</option>
          </select>
        </label>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="p-gutter-md rounded-lg bg-light-error-container text-light-on-error-container font-body text-body-sm"
        >
          {errorMsg}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
        <span className="font-body text-body-sm text-light-on-surface-variant">
          {isAdmissionsPage
            ? 'Fee details shared in person at the Nalchha campus.'
            : 'No online fee required for inquiry.'}
        </span>
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
        >
          <span className="font-body text-label-lg">Submit Inquiry</span>
        </button>
      </div>

      {submittedRecord && (
        <div
          role="status"
          className="p-gutter-md rounded-lg bg-light-surface-variant text-light-primary font-body text-body-md"
        >
          {isAdmissionsPage
            ? `Thank you. Your inquiry for ${submittedRecord.studentName} (${submittedRecord.gradeStage}) for the 2027–28 session (starting 1st April 2027) is recorded. Our office will call you within one working day.`
            : `Thank you. Your inquiry for ${submittedRecord.studentName} (${submittedRecord.gradeStage}) has been recorded—our Nalchha admissions office will call you within one working day.`}
        </div>
      )}
    </form>
  );
}
