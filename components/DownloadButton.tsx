import React from 'react';
import { DownloadIcon } from './Icons';

interface DownloadButtonProps {
    data: any[];
}

const DownloadButton: React.FC<DownloadButtonProps> = ({ data }) => {
    const handleDownload = () => {
        try {
            // Use a generator function to yield stringified chunks.
            // This avoids creating a massive intermediate string or array of strings
            // in memory, which can cause an "Invalid string length" error for large datasets.
            function* generateJsonChunks() {
                yield '[';
                for (let i = 0; i < data.length; i++) {
                    if (i > 0) {
                        yield ',';
                    }
                    yield JSON.stringify(data[i], null, 2);
                }
                yield ']';
            }

            // FIX: The Blob constructor accepts an iterable (like a generator), but some TypeScript
            // DOM typings incorrectly expect an array. Using `as any` bypasses this type error
            // without creating a large intermediate array in memory, preserving the optimization.
            const blob = new Blob(generateJsonChunks() as any, { type: 'application/json' });
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `generated_data_${data.length}_records.json`;

            document.body.appendChild(link);
            link.click();
            
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Failed to download data:", error);
            alert("An error occurred while preparing the download. The dataset might be too large for your browser to handle.");
        }
    };

    return (
        <button
            onClick={handleDownload}
            className="inline-flex items-center justify-center px-8 py-3 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-green-500 transition-all duration-300 transform hover:scale-105"
        >
            <DownloadIcon className="w-5 h-5 mr-2" />
            Download JSON
        </button>
    );
};

export default DownloadButton;
