'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

function SurveyForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [role, setRole] = useState<'forritari' | 'honnudur'>('forritari');
  const [formData, setFormData] = useState({
    nafn: '',
    fyrirtaeki: '',
    starfsheiti: '',
    faerni: '',
    athugasemdir: '',
    eftirfylgni: false,
    radgjof: false,
    netfang: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const [showExamples, setShowExamples] = useState(false);

  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam === 'honnudur') {
      setRole('honnudur');
    } else if (roleParam === 'forritari') {
      setRole('forritari');
    }
  }, [searchParams]);

  const handleRoleChange = (newRole: 'forritari' | 'honnudur') => {
    setRole(newRole);
    const params = new URLSearchParams(searchParams.toString());
    params.set('role', newRole);
    router.push(`?${params.toString()}`);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, role })
      });
      
      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setMessage(result.message);
        setFormData({ nafn: '', fyrirtaeki: '', starfsheiti: '', faerni: '', athugasemdir: '', eftirfylgni: false, radgjof: false, netfang: '' });
      } else {
        setStatus('error');
        setMessage(result.message);
      }
    } catch (error) {
      setStatus('error');
      setMessage('Villa kom upp við að senda formið. Vinsamlegast reyndu aftur síðar.');
    }
  };

  if (status === 'success') {
    return (
      <div className="w-full max-w-xl text-center py-12">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Takk fyrir svarið!</h2>
        <p className="text-lg text-gray-600 mb-10">{message}</p>
        <button 
          onClick={() => setStatus('idle')}
          className="bg-black text-white px-10 py-4 rounded-full font-bold hover:bg-gray-800 transition shadow-xl shadow-black/10 active:scale-95"
        >
          Senda annað svar
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto pb-24">
      {/* Role Switcher */}
      <div className="inline-flex p-1.5 bg-gray-100 rounded-2xl mb-12 w-full">
        <button
          onClick={() => handleRoleChange('forritari')}
          className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all duration-200 ${role === 'forritari' ? 'bg-white text-black shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
        >
          Forritari
        </button>
        <button
          onClick={() => handleRoleChange('honnudur')}
          className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all duration-200 ${role === 'honnudur' ? 'bg-white text-black shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
        >
          Hönnuður
        </button>
      </div>

      <header className="mb-12">
        <h1 className="text-4xl font-black tracking-tight text-gray-900 mb-4 leading-tight">
          Hvað eiga nýútskrifaðir {role === 'forritari' ? 'forritarar' : 'hönnuðir'} að kunna?
        </h1>
        <p className="text-xl text-gray-600">Hjálpaðu okkur að skilja væntingar atvinnulífsins til nýrra útskrifaðra nemenda.</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="space-y-8">
          <div>
            <label className="block text-sm font-black text-gray-900 mb-3 uppercase tracking-widest">Fullt nafn</label>
            <input
              type="text"
              name="nafn"
              required
              value={formData.nafn}
              onChange={handleChange}
              className="w-full px-5 py-4 bg-white border-2 border-gray-200 focus:border-black rounded-2xl transition-all outline-none text-lg font-medium placeholder:text-gray-400"
              placeholder="Jón Jónsson"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-black text-gray-900 mb-3 uppercase tracking-widest">Fyrirtæki</label>
              <input
                type="text"
                name="fyrirtaeki"
                required
                value={formData.fyrirtaeki}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-white border-2 border-gray-200 focus:border-black rounded-2xl transition-all outline-none text-lg font-medium"
              />
            </div>
            <div>
              <label className="block text-sm font-black text-gray-900 mb-3 uppercase tracking-widest">Starfsheiti</label>
              <input
                type="text"
                name="starfsheiti"
                required
                value={formData.starfsheiti}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-white border-2 border-gray-200 focus:border-black rounded-2xl transition-all outline-none text-lg font-medium"
              />
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="flex justify-between items-end mb-3">
            <label className="block text-sm font-black text-gray-900 uppercase tracking-widest leading-none">
              Væntingar til færni
            </label>
            <button 
              type="button"
              onClick={() => setShowExamples(!showExamples)}
              className="text-xs font-black text-blue-600 hover:text-blue-800 flex items-center gap-1.5 bg-blue-50 px-3 py-1.5 rounded-xl transition-all hover:scale-105 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
              Sjá dæmi
            </button>
          </div>

          {showExamples && (
            <div className="mb-6 p-6 bg-gray-50 rounded-2xl border-2 border-gray-100 text-gray-700 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex justify-between items-start mb-4">
                <span className="font-black text-sm uppercase tracking-wider">Hugmyndir að færni:</span>
                <button onClick={() => setShowExamples(false)} className="text-gray-400 hover:text-black transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              <ul className="space-y-2.5 list-disc pl-5 font-medium">
                {role === 'forritari' ? (
                  <>
                    <li>Kunna vel á grunn atriði í forritun (gagnaskipan, reiknirit).</li>
                    <li>Kunna vel að nota AI tól (Copilot, ChatGPT) til hagræðingar.</li>
                    <li>Kunna vel á útgáfustýringu og samvinnu í gegnum GitHub.</li>
                    <li>Kunna vel að vinna í hópum og skilja Agile vinnulag.</li>
                  </>
                ) : (
                  <>
                    <li>Kunna vel á Figma og vinna með hönnunarkerfi.</li>
                    <li>Kunna að nýta AI við hugmyndavinnu og prótótýpugerð.</li>
                    <li>Skilningur á UX rannsóknum og notendaprófunum.</li>
                    <li>Kunna að miðla hönnun og rökstyðja hönnunarákvarðanir.</li>
                  </>
                )}
              </ul>
            </div>
          )}

          <textarea
            name="faerni"
            required
            rows={8}
            value={formData.faerni}
            onChange={handleChange}
            className="w-full px-5 py-4 bg-white border-2 border-gray-200 focus:border-black rounded-2xl transition-all outline-none resize-none text-lg font-medium placeholder:text-gray-400"
            placeholder="Lýstu þeirri færni sem þú telur mikilvægasta..."
          />
        </div>

        <div>
          <label className="block text-sm font-black text-gray-900 mb-3 uppercase tracking-widest">Annað (valfrjálst)</label>
          <textarea
            name="athugasemdir"
            rows={3}
            value={formData.athugasemdir}
            onChange={handleChange}
            className="w-full px-5 py-4 bg-white border-2 border-gray-200 focus:border-black rounded-2xl transition-all outline-none resize-none text-lg font-medium"
          />
        </div>

        <div className="bg-gray-50 p-8 rounded-3xl border-2 border-gray-100 space-y-6">
          <h3 className="text-lg font-black text-gray-900 uppercase tracking-widest mb-2">Samstarf og eftirfylgni</h3>
          
          <div className="space-y-6">
            <div className="group">
              <label className="flex items-start gap-4 cursor-pointer">
                <input
                  type="checkbox"
                  name="eftirfylgni"
                  checked={formData.eftirfylgni}
                  onChange={handleChange}
                  className="mt-1.5 h-6 w-6 rounded-lg border-2 border-gray-300 text-black focus:ring-black cursor-pointer transition-all checked:bg-black"
                />
                <div className="flex flex-col">
                  <span className="text-gray-900 font-bold text-lg leading-tight group-hover:text-black transition-colors">
                    Ég er til í frekari samræður um þetta málefni.
                  </span>
                  <span className="text-sm text-gray-500 font-medium mt-1 italic">
                    Þú ert velkomin(n) í kaffi til okkar, við getum komið til þín eða tekið fjarfund.
                  </span>
                </div>
              </label>
            </div>

            <div className="group">
              <label className="flex items-start gap-4 cursor-pointer">
                <input
                  type="checkbox"
                  name="radgjof"
                  checked={formData.radgjof}
                  onChange={handleChange}
                  className="mt-1.5 h-6 w-6 rounded-lg border-2 border-gray-300 text-black focus:ring-black cursor-pointer transition-all checked:bg-black"
                />
                <div className="flex flex-col">
                  <span className="text-gray-900 font-bold text-lg leading-tight group-hover:text-black transition-colors">
                    Ég hef áhuga á að taka þátt í fagráði skólans.
                  </span>
                  <span className="text-sm text-gray-500 font-medium mt-1 italic">
                    Þú yrðir hluti af hópi sem veitir ráðgjöf um þróun markaðarins, gæti komið með fyrirlestra eða dæmt verkefni.
                  </span>
                </div>
              </label>
            </div>
          </div>

          {(formData.eftirfylgni || formData.radgjof) && (
            <div className="pt-4 animate-in fade-in slide-in-from-top-2">
              <label className="block text-sm font-black text-gray-900 mb-3 uppercase tracking-widest">Netfang</label>
              <input
                type="email"
                name="netfang"
                required
                value={formData.netfang}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-white border-2 border-gray-200 focus:border-black rounded-2xl transition-all outline-none text-lg font-medium"
                placeholder="netfang@fyrirtaeki.is"
              />
            </div>
          )}
        </div>

        {status === 'error' && (
          <div className="p-4 bg-red-50 text-red-700 rounded-2xl text-sm font-bold border-2 border-red-100">
            {message}
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full bg-black text-white font-black py-5 px-8 rounded-2xl hover:bg-gray-800 transition-all disabled:bg-gray-300 shadow-2xl shadow-black/10 text-xl active:scale-[0.99]"
        >
          {status === 'submitting' ? 'Sendir svar...' : 'Senda svar'}
        </button>
      </form>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Absolute Branding Overlay */}
      <nav className="absolute top-0 left-0 right-0 z-50 pointer-events-none">
        <div className="w-full px-6 md:px-12 h-32 flex justify-between items-center">
          <div className="pointer-events-auto">
            <Link href="https://io.vefskoli.is" target="_blank" className="hover:opacity-80 transition-opacity">
              <Image 
                src="/logoFilled.094e7edc.svg" 
                alt="Vefskólinn Logo" 
                width={240} 
                height={60} 
                className="h-14 md:h-16 w-auto"
                priority
              />
            </Link>
          </div>
          <div className="pointer-events-auto">
            <Link 
              href="https://io.vefskoli.is" 
              target="_blank"
              className="bg-black text-white px-6 py-3 rounded-full font-black text-sm uppercase tracking-widest hover:bg-gray-800 transition-all shadow-lg shadow-black/10 active:scale-95 inline-block"
            >
              io.vefskoli.is
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex flex-col items-center py-24 px-4 md:py-32 lg:py-48">
        <Suspense fallback={<div className="text-gray-500 font-medium">Hleður...</div>}>
          <SurveyForm />
        </Suspense>
      </div>
    </main>
  );
}
