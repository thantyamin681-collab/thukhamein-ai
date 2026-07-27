import React from 'react';

export default function PersonaView() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold mb-4 text-slate-800">ThuKhaMein Persona Settings</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1 text-slate-700">System Prompt (AI စရိုက်သဘာဝ)</label>
          <textarea 
            rows="4" 
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            defaultValue="မင်္ဂလာပါ။ ငါက ကျောင်း၏ တရားဝင် AI Assistant 'သုခမိန်' ဖြစ်ပါတယ်။ ကျောင်းသားများနှင့် မိဘများကို ယဉ်ကျေးပျူငှာစွာ ကူညီဖြေကြားပေးပါမည်။"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-slate-700">Tone of Voice</label>
          <select className="w-full p-2.5 border rounded-lg focus:outline-none">
            <option>Friendly & Helpful (ဖော်ရွေပြီး ကူညီတတ်သော)</option>
            <option>Formal & Professional (ကျောင်းသုံး တရားဝင်)</option>
          </select>
        </div>
        <button className="bg-purple-600 text-white px-5 py-2.5 rounded-lg hover:bg-purple-700 transition">
          Persona ပြောင်းလဲမှုများကို သိမ်းမည်
        </button>
      </div>
    </div>
  );
}