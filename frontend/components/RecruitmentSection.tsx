import React, { useState, useEffect } from 'react';
import { RECRUITMENT_LIST, SCHOOL_INFO } from '../constants';
import { RecruitmentJob } from '../types';
import {
  submitJobApplication,
  subscribeToVacancies,
  validateApplicationFiles,
  APPLICATION_FILE_ACCEPT,
  MAX_APPLICATION_FILES,
} from '../services/firebaseService';
import { Briefcase, CheckCircle, Mail, Clock, Send, AlertTriangle, FileText, X, CheckCircle2, ShieldCheck, Paperclip } from 'lucide-react';

export const RecruitmentSection: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<RecruitmentJob | null>(null);
  const [applyModalJob, setApplyModalJob] = useState<RecruitmentJob | null>(null);

  // 职位来自管理后台（Firestore）；后台尚未导入任何职位时，沿用网站内置的职位列表。
  const [jobs, setJobs] = useState<RecruitmentJob[]>(RECRUITMENT_LIST);
  useEffect(() => {
    const unsubscribe = subscribeToVacancies(
      (items) => {
        setJobs(items.length === 0 ? RECRUITMENT_LIST : items.filter((v) => v.status === 'open'));
      },
      () => setJobs(RECRUITMENT_LIST)
    );
    return unsubscribe;
  }, []);

  // Application Form State
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantMajor, setApplicantMajor] = useState('');
  const [applicantMessage, setApplicantMessage] = useState('');
  const [applicantFiles, setApplicantFiles] = useState<File[]>([]);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [successReferenceId, setSuccessReferenceId] = useState<string | null>(null);

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyModalJob) return;

    const fileProblem = validateApplicationFiles(applicantFiles);
    if (fileProblem) {
      setSubmitError(fileProblem);
      return;
    }

    setSubmitError(null);
    setSubmitted(true);
    try {
      const docId = await submitJobApplication({
        jobId: applyModalJob.id,
        jobTitle: applyModalJob.title,
        department: applyModalJob.department,
        applicantName,
        applicantPhone,
        applicantEmail,
        applicantMajor,
        applicantMessage,
      }, applicantFiles);

      setSuccessReferenceId(docId);
      setSubmitted(false);
    } catch (err) {
      console.error('Job application error:', err);
      // 如实告知失败（不再显示“已送达”的假提示），并保留已填内容，方便重试或改用电邮
      setSubmitError(
        '提交未能完成，请检查网络后重试；或将简历电邮至 ' + SCHOOL_INFO.email + '。' +
        (err instanceof Error && err.message ? '（' + err.message + '）' : '')
      );
      setSubmitted(false);
    }
  };

  const handleCloseModal = () => {
    setApplyModalJob(null);
    setSuccessReferenceId(null);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setApplicantMajor('');
    setApplicantMessage('');
    setApplicantFiles([]);
    setSubmitError(null);
  };

  return (
    <section id="recruitment" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-jitsin-red/10 text-jitsin-red text-xs font-bold tracking-wider uppercase mb-3">
              <Briefcase className="w-4 h-4 text-amber-500" />
              <span>Career & Recruitment</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-stone-900 tracking-tight">
              诚聘贤才 · 共育桃李
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              百年树人，良师为本。大山脚日新独立中学提供优渥的教职员薪资福利、完善的公积金（EPF/SOCSO）、常年进修培训津贴与充满敬意的人文教育舞台。
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-4 text-xs text-amber-900 max-w-sm">
            <span className="font-bold block mb-1">📮 简历常年接收邮箱：</span>
            <a href={`mailto:${SCHOOL_INFO.email}`} className="text-jitsin-red font-semibold underline block">
              {SCHOOL_INFO.email}
            </a>
            <span className="text-[11px] text-amber-800/80 mt-1 block">邮件标题请注明: 应聘职位+姓名+学历</span>
          </div>
        </div>

        {/* Jobs List */}
        <div className="space-y-4">
          {jobs.length === 0 && (
            <div className="bg-stone-50 rounded-2xl p-8 border border-stone-200 text-center text-sm text-stone-600">
              目前暂无开放的职位。欢迎将简历电邮至{' '}
              <a href={`mailto:${SCHOOL_INFO.email}`} className="text-jitsin-red font-semibold underline">
                {SCHOOL_INFO.email}
              </a>
              ，我们将在有空缺时与您联系。
            </div>
          )}
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-stone-50 rounded-2xl p-6 border border-stone-200 hover:border-amber-400 hover:shadow-lg transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold bg-jitsin-red text-white px-2.5 py-0.5 rounded-full">
                      {job.department}
                    </span>
                    <span className="text-xs bg-stone-200 text-stone-700 px-2.5 py-0.5 rounded-full font-medium">
                      {job.type}
                    </span>
                    {job.urgent && (
                      <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full font-bold flex items-center gap-1 animate-pulse">
                        <AlertTriangle className="w-3 h-3" />
                        急聘
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold font-serif text-stone-900">
                    {job.title}
                  </h3>

                  {job.deadline && (
                    <div className="flex items-center gap-4 text-xs text-stone-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        申请截止日期: {job.deadline}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}
                    className="px-4 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-200 text-xs font-semibold transition-colors"
                  >
                    {selectedJob?.id === job.id ? '收起详情' : '职位职责与资格'}
                  </button>
                  <button
                    onClick={() => {
                      setApplyModalJob(job);
                      setSuccessReferenceId(null);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-jitsin-red hover:bg-jitsin-deepred text-white text-xs font-semibold shadow transition-all flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>即刻申请</span>
                  </button>
                </div>
              </div>

              {/* Collapsible Requirements */}
              {selectedJob?.id === job.id && (
                <div className={`mt-6 pt-6 border-t border-stone-200 grid grid-cols-1 ${job.responsibilities.length > 0 ? 'md:grid-cols-2' : ''} gap-6 animate-in slide-in-from-top-2 duration-200`}>
                  <div>
                    <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      任职条件与资格要求
                    </h4>
                    <ul className="space-y-1.5 text-xs text-stone-600 list-disc list-inside">
                      {job.requirements.map((req, i) => (
                        <li key={i} className="leading-relaxed">{req}</li>
                      ))}
                    </ul>
                  </div>

                  {job.responsibilities.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-jitsin-red" />
                        主要岗位职责
                      </h4>
                      <ul className="space-y-1.5 text-xs text-stone-600 list-disc list-inside">
                        {job.responsibilities.map((resp, i) => (
                          <li key={i} className="leading-relaxed">{resp}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Apply Modal with Firestore Persistence */}
        {applyModalJob && (
          <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200 border border-stone-200 relative">
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>

              {successReferenceId ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-serif text-stone-900">
                      申请已成功送达人事处
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">
                      您的求职档案已安全同步至日新独中 Cloud Firestore 云端人才库。
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 text-left text-xs space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-stone-500">应聘职位：</span>
                      <span className="font-semibold text-stone-800">{applyModalJob.title}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">申请参考流水号：</span>
                      <span className="font-mono font-bold text-jitsin-red">{successReferenceId}</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-stone-500">
                    提示：如需补充简历或证明文件，亦可电邮至 <strong>{SCHOOL_INFO.email}</strong>，并注明上方参考流水号。
                  </p>

                  <button
                    onClick={handleCloseModal}
                    className="w-full py-2.5 rounded-xl bg-jitsin-red text-white text-xs font-bold shadow hover:bg-jitsin-deepred"
                  >
                    完成并返回
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <span className="text-xs font-bold text-jitsin-red uppercase tracking-wider">
                      教职员职位在线投递
                    </span>
                    <h3 className="text-xl font-bold font-serif text-stone-900 mt-1">
                      {applyModalJob.title}
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      所属组别：{applyModalJob.department}
                    </p>
                  </div>

                  <form onSubmit={handleSubmitApplication} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        求职者全名 (中/英文) *
                      </label>
                      <input
                        type="text"
                        required
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="例如: 陈志明 Tan Chee Meng"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-jitsin-red/20 focus:border-jitsin-red"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          联系电话 (WhatsApp) *
                        </label>
                        <input
                          type="tel"
                          required
                          value={applicantPhone}
                          onChange={(e) => setApplicantPhone(e.target.value)}
                          placeholder="+6012-3456789"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-jitsin-red/20 focus:border-jitsin-red"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          电子邮箱 (Email) *
                        </label>
                        <input
                          type="email"
                          required
                          value={applicantEmail}
                          onChange={(e) => setApplicantEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-jitsin-red/20 focus:border-jitsin-red"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        最高学历及主修科目 *
                      </label>
                      <input
                        type="text"
                        required
                        value={applicantMajor}
                        onChange={(e) => setApplicantMajor(e.target.value)}
                        placeholder="例如: 马来亚大学理学士（物理系主修）"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-jitsin-red/20 focus:border-jitsin-red"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        个人教学经历与自我介绍简介
                      </label>
                      <textarea
                        rows={3}
                        value={applicantMessage}
                        onChange={(e) => setApplicantMessage(e.target.value)}
                        placeholder="简要阐述过往教学或专业经历、可到职时间及教育热忱..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-jitsin-red/20 focus:border-jitsin-red"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5">
                        <Paperclip className="w-3.5 h-3.5" />
                        上传简历及证明文件（可选）
                      </label>
                      <input
                        type="file"
                        multiple
                        accept={APPLICATION_FILE_ACCEPT}
                        onChange={(e) => {
                          const picked = Array.from(e.target.files || []) as File[];
                          setApplicantFiles(picked);
                          setSubmitError(validateApplicationFiles(picked));
                        }}
                        className="w-full text-xs text-stone-600 file:mr-3 file:px-3 file:py-2 file:rounded-lg file:border-0 file:bg-stone-100 file:text-stone-700 file:text-xs file:font-semibold hover:file:bg-stone-200"
                      />
                      <p className="text-[11px] text-stone-500 mt-1">
                        PDF、Word、JPG、PNG、WebP；最多 {MAX_APPLICATION_FILES} 个文件，每个不超过 10 MB。
                      </p>
                      {applicantFiles.length > 0 && (
                        <ul className="mt-1 space-y-0.5 text-[11px] text-stone-600">
                          {applicantFiles.map((f, i) => (
                            <li key={i} className="truncate">
                              {f.name} ({(f.size / 1024 / 1024).toFixed(1)} MB)
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span>资料经加密传输并保存在校方私有云端，仅供校方招聘遴选使用，只有获授权的校方人员可查看。</span>
                    </div>

                    {submitError && (
                      <div role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                        {submitError}
                      </div>
                    )}

                    <div className="pt-2 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={handleCloseModal}
                        className="px-4 py-2 rounded-xl text-stone-600 hover:bg-stone-100 text-xs font-semibold"
                      >
                        取消
                      </button>
                      <button
                        type="submit"
                        disabled={submitted}
                        className="px-6 py-2.5 rounded-xl bg-jitsin-red hover:bg-jitsin-deepred text-white text-xs font-bold shadow disabled:opacity-50 flex items-center gap-2"
                      >
                        {submitted ? (applicantFiles.length > 0 ? '上传并归档中...' : '云端归档中...') : '确认提交应聘'}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
