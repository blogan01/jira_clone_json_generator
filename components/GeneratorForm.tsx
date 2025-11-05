
import React from 'react';

interface GeneratorFormProps {
    numRows: number;
    setNumRows: (value: number) => void;
    onGenerate: () => void;
    isGenerating: boolean;
}

const GeneratorForm: React.FC<GeneratorFormProps> = ({ numRows, setNumRows, onGenerate, isGenerating }) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value, 10);
        if (!isNaN(value) && value > 0) {
            setNumRows(value);
        } else if (e.target.value === '') {
            setNumRows(0);
        }
    };

    return (
        <div className="bg-gray-900 p-6 rounded-xl space-y-4 border border-gray-700">
             <label htmlFor="numRows" className="block text-sm font-medium text-gray-300">
                Number of Records to Generate
            </label>
            <div className="flex flex-col sm:flex-row gap-4">
                <input
                    id="numRows"
                    type="number"
                    value={numRows}
                    onChange={handleInputChange}
                    min="1"
                    max="2000000"
                    disabled={isGenerating}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition duration-200 disabled:opacity-50"
                    placeholder="e.g., 500000"
                />
                <button
                    onClick={onGenerate}
                    disabled={isGenerating || numRows <= 0}
                    className="w-full sm:w-auto px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg shadow-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-primary-500 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:opacity-70 flex items-center justify-center"
                >
                    {isGenerating ? (
                        <>
                           <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                               <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                           </svg>
                           Generating...
                        </>
                    ) : 'Generate Data'}
                </button>
            </div>
            <p className="text-xs text-gray-500 pt-2">
                Note: Generating very large datasets (&gt; 1,000,000) may be slow and consume significant memory in your browser.
            </p>
        </div>
    );
};

export default GeneratorForm;
