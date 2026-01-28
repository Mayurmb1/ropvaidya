
import React, { useState, useRef, useCallback } from 'react';
import { analyzePlantImage } from './services/geminiService';
import { PlantAnalysis, AppState, ToastMessage } from './types';
import Toast from './components/Toast';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [analysis, setAnalysis] = useState<PlantAnalysis | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);


  const showToast = (message: string, type: 'error' | 'success') => {
    setToast({ message, type });
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate if it's an image
    if (!file.type.startsWith('image/')) {
      showToast("कृपया वैध फोटो निवडा", 'error');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      setSelectedImage(reader.result as string);
      processImage(base64String);
    };
    reader.onerror = () => {
      showToast("फोटो वाचताना त्रुटी आली", 'error');
    };
    reader.readAsDataURL(file);
  };

  const processImage = async (base64Data: string) => {
    setAppState(AppState.LOADING);
    setAnalysis(null);

    try {
      if (!navigator.onLine) {
        throw new Error("OFFLINE");
      }

      const result = await analyzePlantImage(base64Data);
      setAnalysis(result);
      setAppState(AppState.RESULT);
    } catch (error: any) {
      console.error(error);
      setAppState(AppState.ERROR);

      if (error.message === "OFFLINE") {
        showToast("तुमचे इंटरनेट बंद आहे", 'error');
      } else if (error.message === "API_KEY_MISSING") {
        showToast("सिस्टम एरर: API की उपलब्ध नाही", 'error');
      } else {
        showToast("फोटो पुन्हा काढा किंवा सर्व्हर एरर तपासा", 'error');
      }
    }
  };

  const triggerPicker = () => {
    fileInputRef.current?.click();
  };

  const resetApp = () => {
    setAppState(AppState.IDLE);
    setAnalysis(null);
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-green-50 text-gray-800 pb-10">
      {/* Header */}
      <header className="w-full bg-green-700 py-6 px-4 shadow-md sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-center text-white">रोपवैद्य</h1>
        <p className="text-center text-green-100 text-sm mt-1">तुमच्या वनस्पतीचा डॉक्टर</p>
      </header>

      <main className="w-full max-w-md px-4 mt-8 flex-grow">
        {appState === AppState.IDLE && (
          <div className="bg-white rounded-3xl p-8 shadow-xl text-center border-t-4 border-green-500">
            <div className="mb-6 flex justify-center">
              <div className="bg-green-100 p-6 rounded-full">
                <svg className="w-16 h-16 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
            </div>
            <h2 className="text-xl font-bold mb-4">रोगाची ओळख पटवा</h2>
            <p className="text-gray-600 mb-8">वनस्पतीच्या पानाचा स्पष्ट फोटो काढा किंवा गॅलरीमधून निवडा.</p>

            <button
              onClick={triggerPicker}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg active:scale-95"
            >
              फोटो काढा / निवडा
            </button>
          </div>
        )}

        {appState === AppState.LOADING && (
          <div className="flex flex-col items-center justify-center p-12 bg-white rounded-3xl shadow-xl">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-600 mb-6"></div>
            <p className="text-lg font-medium text-green-800">फोटो तपासत आहे...</p>
            <p className="text-sm text-gray-500 mt-2">कृपया काही क्षण थांबा</p>
          </div>
        )}

        {(appState === AppState.RESULT || appState === AppState.ERROR) && selectedImage && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-green-100">
              <img src={selectedImage} alt="Selected Leaf" className="w-full h-64 object-cover" />

              {appState === AppState.RESULT && analysis && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-4 py-1 rounded-full text-sm font-bold ${analysis.healthStatus.includes('निरोगी') ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                      {analysis.healthStatus}
                    </span>
                    <span className="text-sm text-gray-500">
                      अवस्था: {analysis.severity}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-green-900 mb-2">{analysis.diseaseName}</h3>

                  <div className="mt-6">
                    <h4 className="font-bold text-gray-700 border-b pb-2 mb-3">उपचार आणि उपाय:</h4>
                    <div className="text-gray-600 leading-relaxed whitespace-pre-line text-sm md:text-base">
                      {analysis.treatment}
                    </div>
                  </div>
                </div>
              )}

              {appState === AppState.ERROR && (
                <div className="p-8 text-center">
                  <p className="text-red-600 font-bold mb-4">काहीतरी चूक झाली!</p>
                  <button
                    onClick={resetApp}
                    className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium"
                  >
                    परत जा
                  </button>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <button
                onClick={resetApp}
                className="flex-1 bg-white border-2 border-green-600 text-green-600 font-bold py-3 rounded-xl hover:bg-green-50"
              >
                पुन्हा तपासा
              </button>
              <button
                onClick={triggerPicker}
                className="flex-1 bg-green-600 text-white font-bold py-3 rounded-xl shadow-md hover:bg-green-700"
              >
                दुसरा फोटो
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        // capture="environment"
        className="hidden"
      />

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Footer Info */}
      <footer className="mt-auto py-6 text-center text-gray-400 text-xs px-4">
        <p className="mb-2 italic text-sm text-green-600">
          "निसर्ग हाच श्रेष्ठ गुरू आहे, त्याचे रक्षण करणे आपले कर्तव्य आहे."
        </p>
      </footer>
    </div>
  );
};

export default App;
