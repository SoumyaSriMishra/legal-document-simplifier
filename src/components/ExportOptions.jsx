import { Download } from 'lucide-react'
import { generatePDFReport } from '../utils/exportUtils.js'

export default function ExportOptions({ analysisData, documentInfo, userPreferences = {} }) {
    const handleDownloadPDF = () => {
        // generatePDFReport saves the file directly using jsPDF
        generatePDFReport(analysisData, documentInfo, userPreferences)
    }

    return (
        <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Export Analysis</h2>
            <button
                onClick={handleDownloadPDF}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
                <Download className="h-5 w-5" />
                <span>Download PDF Report</span>
            </button>
            <p className="text-xs text-gray-500 mt-2 text-center">
                Generates a complete multi-page report matching the analysis shown
            </p>
        </div>
    )
}
