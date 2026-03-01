
import React, { useState } from 'react';
import { generateWPPlugin } from './services/geminiService';
import { GeneratedPlugin, GenerationStatus } from './types';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [plugin, setPlugin] = useState<GeneratedPlugin | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeFileIndex, setActiveFileIndex] = useState(0);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setStatus(GenerationStatus.LOADING);
    setError(null);
    try {
      const result = await generateWPPlugin(prompt);
      setPlugin(result);
      setStatus(GenerationStatus.SUCCESS);
      setActiveFileIndex(0);
    } catch (err: any) {
      setError(err.message || 'En uventet feil oppstod.');
      setStatus(GenerationStatus.ERROR);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Kopiert til utklippstavlen!');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900">WP Plugin Lager</h1>
          </div>
          <div className="text-sm text-gray-500 font-medium">
            AI-Drevet WordPress Utvikling
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Input Section */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <label htmlFor="prompt" className="block text-sm font-semibold text-gray-700 mb-2">
                Beskriv din WordPress Plugin
              </label>
              <textarea
                id="prompt"
                rows={6}
                className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="F.eks: Lag en plugin som legger til en tilpasset post-type for 'Bøker' med metadata for forfatter og årstall..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <button
                onClick={handleGenerate}
                disabled={status === GenerationStatus.LOADING || !prompt}
                className={`mt-4 w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white transition-colors ${
                  status === GenerationStatus.LOADING ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {status === GenerationStatus.LOADING ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Genererer kode...
                  </>
                ) : 'Generer Plugin'}
              </button>
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <h3 className="text-sm font-bold text-blue-900 mb-2 uppercase tracking-wider">Sikkerhetsgaranti</h3>
              <ul className="text-xs text-blue-800 space-y-2 list-disc pl-4">
                <li>Automatiske <code>ABSPATH</code> sjekker</li>
                <li>Prefixing for å hindre navnekollisjoner</li>
                <li>Escaping av all brukerdata</li>
                <li>Implementasjon av WP Nonces</li>
                <li>PHP 8.1+ kompatibel kode</li>
              </ul>
            </div>
          </div>

          {/* Output Section */}
          <div className="lg:col-span-8">
            {plugin ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-[700px]">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">{plugin.name}</h2>
                    <p className="text-xs text-gray-500 uppercase font-mono tracking-tighter">Prefix: {plugin.prefix}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => copyToClipboard(plugin.files[activeFileIndex].content)}
                      className="px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 rounded hover:bg-blue-100 transition-colors"
                    >
                      Kopier Fil
                    </button>
                  </div>
                </div>

                <div className="flex flex-1 overflow-hidden">
                  {/* File List */}
                  <div className="w-1/3 border-r border-gray-200 overflow-y-auto bg-gray-50">
                    {plugin.files.map((file, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveFileIndex(idx)}
                        className={`w-full text-left px-4 py-3 text-sm transition-colors border-b border-gray-100 ${
                          activeFileIndex === idx 
                            ? 'bg-white border-l-4 border-l-blue-600 font-semibold text-blue-700' 
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <div className="truncate font-mono text-xs">{file.path}</div>
                        <div className="text-[10px] text-gray-400 mt-1 line-clamp-1 italic">{file.description}</div>
                      </button>
                    ))}
                  </div>

                  {/* Code Preview */}
                  <div className="flex-1 overflow-hidden relative">
                    <pre className="h-full overflow-auto p-6 bg-gray-900 text-gray-100 text-xs font-mono leading-relaxed">
                      <code>{plugin.files[activeFileIndex].content}</code>
                    </pre>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-[700px] bg-white rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 p-12 text-center">
                <div className="bg-gray-100 p-4 rounded-full mb-4">
                  <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Ingen plugin generert ennå</h3>
                <p className="max-w-xs mx-auto">Skriv inn en beskrivelse til venstre og klikk på "Generer Plugin" for å starte den magiske prosessen.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Installation Instructions (Footer) */}
      <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Slik installerer du din nye plugin:</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex space-x-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">1</div>
              <p className="text-sm text-gray-600">Opprett en ny mappe i din WordPress-installasjon under <code>wp-content/plugins/</code>.</p>
            </div>
            <div className="flex space-x-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">2</div>
              <p className="text-sm text-gray-600">Opprett filene vist ovenfor med nøyaktig samme filnavn og innhold.</p>
            </div>
            <div className="flex space-x-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">3</div>
              <p className="text-sm text-gray-600">Gå til 'Plugins' i ditt WordPress Dashboard og klikk på 'Aktiver' under den nye modulen.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
