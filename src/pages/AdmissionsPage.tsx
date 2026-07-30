import React, { useState } from 'react';
import { api } from '../services/api';
import { AdmissionApplication } from '../types';
import { FileCheck, Search, CheckCircle2, AlertCircle, Send, Sparkles } from 'lucide-react';

export const AdmissionsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'apply' | 'status'>('apply');

  // Application Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [programme, setProgramme] = useState('B.Ed. Upper Primary Education (Mathematics & Science)');
  const [wassceAggregate, setWassceAggregate] = useState<number>(12);
  const [address, setAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<{ message: string; appNo: string } | null>(null);

  // Status Checker State
  const [searchAppNo, setSearchAppNo] = useState('');
  const [searching, setSearching] = useState(false);
  const [foundApp, setFoundApp] = useState<AdmissionApplication | null>(null);
  const [searchError, setSearchError] = useState('');

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.submitAdmission({
        fullName,
        email,
        phone,
        programme,
        wassceAggregate: Number(wassceAggregate),
        address,
      });
      setSubmitSuccess({ message: res.message, appNo: res.applicationNo });
      setFullName('');
      setEmail('');
      setPhone('');
      setAddress('');
    } catch (err: any) {
      alert(err.message || 'Error submitting application');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCheckStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchAppNo.trim()) return;
    setSearching(true);
    setSearchError('');
    setFoundApp(null);
    try {
      const appItem = await api.checkAdmissionStatus(searchAppNo.trim());
      setFoundApp(appItem);
    } catch (err: any) {
      setSearchError(err.message || 'Application not found');
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold text-amber-500 uppercase tracking-widest px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950">
          2026/2027 ADMISSION PORTAL
        </span>
        <h1 className="text-4xl font-extrabold font-serif text-slate-900 dark:text-white">
          Methodist College of Education Online Admissions
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Submit your application for 4-Year B.Ed. degree programmes or check your existing admission status online.
        </p>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-3 pt-4">
          <button
            onClick={() => setActiveTab('apply')}
            className={`px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
              activeTab === 'apply'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            Apply Online Now
          </button>
          <button
            onClick={() => setActiveTab('status')}
            className={`px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
              activeTab === 'status'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            Check Application Status
          </button>
        </div>
      </div>

      {/* Application Form */}
      {activeTab === 'apply' && (
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
          {submitSuccess ? (
            <div className="text-center space-y-4 py-8">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">
                Application Submitted Successfully!
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Your Application Serial Number is:
              </p>
              <div className="p-4 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 font-extrabold font-mono text-xl border border-amber-300 inline-block">
                {submitSuccess.appNo}
              </div>
              <p className="text-xs text-slate-500">
                Please save this serial number to check your admission status.
              </p>
              <button
                onClick={() => setSubmitSuccess(null)}
                className="bg-teal-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleApply} className="space-y-4">
              <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3">
                Applicant Information Form
              </h3>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Full Legal Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Kwaku Duah Agyemang"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g., kwaku@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+233 24 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Choice of Programme</label>
                <select
                  value={programme}
                  onChange={(e) => setProgramme(e.target.value)}
                  className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-medium"
                >
                  <option value="B.Ed. Upper Primary Education (Mathematics & Science)">B.Ed. Upper Primary Education (Mathematics & Science)</option>
                  <option value="B.Ed. Early Childhood Education">B.Ed. Early Childhood Education</option>
                  <option value="B.Ed. Junior High School (JHS) Education - Science & ICT">B.Ed. JHS Education - Science & ICT</option>
                  <option value="B.Ed. Junior High School (JHS) Education - Languages">B.Ed. JHS Education - Languages</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">WASSCE Best 6 Aggregate</label>
                  <input
                    type="number"
                    min="6"
                    max="36"
                    value={wassceAggregate}
                    onChange={(e) => setWassceAggregate(Number(e.target.value))}
                    className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Postal Address</label>
                  <input
                    type="text"
                    placeholder="P.O. Box / Hometown Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition"
              >
                {submitting ? 'Submitting Application...' : 'Submit Application Form'}
              </button>
            </form>
          )}
        </div>
      )}

      {/* Status Checker */}
      {activeTab === 'status' && (
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
          <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white flex items-center gap-2">
            <Search className="w-5 h-5 text-amber-500" />
            <span>Check Application Status Online</span>
          </h3>

          <form onSubmit={handleCheckStatus} className="flex gap-2">
            <input
              type="text"
              placeholder="Enter Application No. (e.g. MET/ADM/2026/089)"
              value={searchAppNo}
              onChange={(e) => setSearchAppNo(e.target.value)}
              required
              className="flex-1 p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-mono"
            />
            <button
              type="submit"
              disabled={searching}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-5 py-3 rounded-xl text-xs"
            >
              {searching ? 'Checking...' : 'Check Status'}
            </button>
          </form>

          {searchError && (
            <div className="p-4 rounded-2xl bg-red-100 text-red-800 text-xs font-semibold border border-red-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{searchError}</span>
            </div>
          )}

          {foundApp && (
            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs font-bold text-teal-700 dark:text-amber-400">
                  {foundApp.applicationNo}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  foundApp.status === 'Accepted' ? 'bg-emerald-100 text-emerald-800' :
                  foundApp.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {foundApp.status}
                </span>
              </div>
              <h4 className="font-bold text-base font-serif text-slate-900 dark:text-white">{foundApp.fullName}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">Programme: {foundApp.programme}</p>
              <p className="text-xs text-slate-500">Date Applied: {foundApp.dateApplied}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
