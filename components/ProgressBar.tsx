
import React from 'react';

interface ProgressBarProps {
    progress: number;
    statusMessage: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, statusMessage }) => {
    return (
        <div className="space-y-3 bg-gray-700/50 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-300">{statusMessage}</span>
                <span className="text-sm font-medium text-primary-400">{progress}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div
                    className="bg-primary-600 h-2.5 rounded-full transition-all duration-300 ease-in-out"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </div>
    );
};

export default ProgressBar;
