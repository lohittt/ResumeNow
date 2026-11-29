import { Sparkles } from 'lucide-react'
import React from 'react'

const ProfessionalSummaryForm = ({data, onChange,setResumeData}) => {
  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'>
        <div>
          <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Professional Summary</h3>
          <p className='text-sm text-gray-500'>Add summary for your resume here</p>
        </div>
      </div>
      <div className='mt-6'>
        <textarea value={data || ""} onChange={(e) => onChange(e.target.value)} rows={7}name='' id="" className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors' placeholder='Write a compelling professional summary that highlights your key strengths and career objectives...'/>
          <p className='text-sm text-gray-500 text-center'>Tip: Keep it concise and focus on your most relevant skills and experiences. </p>
      </div>
    </div>
  )
}

export default ProfessionalSummaryForm
