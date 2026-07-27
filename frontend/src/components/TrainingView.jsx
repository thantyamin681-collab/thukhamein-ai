import React from 'react';

export function KnowledgeBaseView() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold mb-4 text-slate-800">Knowledge Base Management</h2>
      <p className="text-slate-600 mb-6">ကျောင်းသားများ မေးလေ့ရှိသော မေးခွန်းများနှင့် အဖြေများ (Q&A) ကို ဤနေရာတွင် လေ့ကျင့်ပေးပါ။</p>
      <div className="flex gap-3 mb-6">
        <input type="text" placeholder="မေးခွန်းအသစ် ထည့်ရန်..." className="flex-1 p-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <button className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition">ထည့်သွင်းမည်</button>
      </div>
      <div className="border rounded-lg p-4 bg-slate-50 text-slate-500 text-center">
        လက်ရှိ လေ့ကျင့်ထားသော Q&A Data များမရှိသေးပါ။
      </div>
    </div>
  );
}

export function SourceView() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold mb-4 text-slate-800">Data Sources Upload</h2>
      <p className="text-slate-600 mb-6">ကျောင်း၏ PDF ဖိုင်များ၊ စာသင်နှစ် လမ်းညွှန်များနှင့် ဝဘ်ဆိုက် Link များကို upload တင်ပါ။</p>
      <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center bg-slate-50">
        <p className="text-slate-600 mb-2">PDF, DOCX သို့မဟုတ် TXT ဖိုင်များ ဤနေရာသို့ ဆွဲထည့်ပါ</p>
        <button className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-700">Browse Files</button>
      </div>
    </div>
  );
}