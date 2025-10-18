import React, { useState, useCallback } from 'react';
import { generateColorPalette } from '../services/geminiService';
import ColorPalette from '../components/ColorPalette';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>(
    'Pôr do sol vibrante em uma cidade futurista',
  );
  const [numColors, setNumColors] = useState<number>(5);
  const [palette, setPalette] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [isAllCopied, setIsAllCopied] = useState<boolean>(false);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Por favor, insira uma descrição para a paleta.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setPalette([]);
    setCopiedColor(null);
    setIsAllCopied(false);

    try {
      const colors = await generateColorPalette(prompt, numColors);
      setPalette(colors);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Ocorreu um erro inesperado.',
      );
    } finally {
      setIsLoading(false);
    }
  }, [prompt, numColors]);

  const handleCopy = (color: string) => {
    navigator.clipboard.writeText(color);
    setCopiedColor(color);
    setIsAllCopied(false);
    setTimeout(() => {
      setCopiedColor(null);
    }, 2500);
  };

  const handleCopyAll = () => {
    const allColors = palette.join(', ');
    navigator.clipboard.writeText(allColors);
    setCopiedColor(null);
    setIsAllCopied(true);
    setTimeout(() => {
      setIsAllCopied(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-4 sm:p-8">
      <div className="container mx-auto max-w-7xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
            Gerador de Paleta de Cores com IA
          </h1>
          <p className="text-gray-400 mt-2 text-md">
            Descreva um humor, tema ou ideia, e deixe o Gemini criar a paleta de cores perfeita para você.
          </p>
        </header>

        <main>
          <div className="relative bg-gray-800/50 backdrop-blur-lg p-4 sm:p-6 rounded-2xl shadow-2xl border border-gray-700 mb-12">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="relative flex-grow w-full">
                <svg aria-hidden="true" className="absolute w-5 h-5 text-gray-400 left-4 top-1/2 -translate-y-1/2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ex: 'Pôr do sol vibrante...'"
                  className="w-full bg-gray-900 border-2 border-gray-700 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
                  aria-label="Palette description"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-300">Cores:</span>
                <div className="flex items-center bg-gray-900 border-2 border-gray-700 rounded-full px-2">
                  {[3, 4, 5, 6, 7, 8].map((num) => (
                    <button
                      key={num}
                      onClick={() => setNumColors(num)}
                      className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors duration-200 ${
                        numColors === num ? 'bg-pink-600 text-white' : 'text-gray-400 hover:bg-gray-700'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full sm:w-auto flex items-center justify-center px-6 py-3 bg-pink-600 hover:bg-pink-700 disabled:bg-pink-800 disabled:cursor-not-allowed text-white font-bold rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-gray-900"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Gerando...</span>
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 3.5a1.5 1.5 0 011.493 1.355l.007.145v3.502a1.5 1.5 0 01-2.993.145L8.5 8.502V5a1.5 1.5 0 011.5-1.5zM5.5 6a1.5 1.5 0 011.493 1.355L7 7.5v7a1.5 1.5 0 01-3 0v-7A1.5 1.5 0 015.5 6zm9 0a1.5 1.5 0 011.493 1.355L16 7.5v7a1.5 1.5 0 01-3 0v-7a1.5 1.5 0 011.5-1.5z" />
                    </svg>
                    <span>Gerar</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-8">
            {error && (
              <div
                className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center"
                role="alert"
              >
                <strong className="font-bold">Oops! </strong>
                <span className="block sm:inline">{error}</span>
              </div>
            )}

            {!isLoading && palette.length === 0 && !error && (
              <div className="text-center py-16 text-gray-500">
                <p className="text-2xl">
                  Sua paleta de cores gerada aparecerá aqui.
                </p>
                <p>
                  Tente descrever algo como "Manhã de outono na floresta" para começar.
                </p>
              </div>
            )}

            {palette.length > 0 && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-white">Paleta Gerada</h2>
                  <button
                    onClick={handleCopyAll}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 ${
                      isAllCopied
                        ? 'bg-green-500 text-white cursor-default'
                        : 'bg-gray-700 hover:bg-gray-600 text-white'
                    }`}
                  >
                    {isAllCopied ? 'Tudo Copiado!' : 'Copiar Tudo'}
                  </button>
                </div>
                <ColorPalette
                  colors={palette}
                  copiedColor={copiedColor}
                  onCopy={handleCopy}
                />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
