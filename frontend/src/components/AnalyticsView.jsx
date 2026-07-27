import React from 'react';

export default function AnalyticsView() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-slate-800">ThuKhaMein Usage Analytics</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500">စုစုပေါင်း မေးခွန်းများ</p>
          <p className="text-3xl font-bold text-slate-800 mt-2">1,248</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500">အသုံးပြုသူ ကျောင်းသားဦးရေ</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">342</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500">အဖြေပေးနိုင်မှု နှုန်း (Accuracy)</p>
          <p className="text-3xl font-bold text-emerald-600 mt-2">96.4%</p>
        </div>
      </div>
    </div>
  );
}