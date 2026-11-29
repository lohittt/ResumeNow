import React from 'react'
import { Briefcase, PlusIcon, Trash } from 'lucide-react'

const ExperienceForm = ({data, onChange}) => {

    const addExperience = () => {
        const newExperience = {
            company: '',
            position: '',
            start_date: '',
            end_date: '',
            description: '',
            is_current: false,
        };
        onChange([...data, newExperience]);
    }

    const removeExperience = (index) => {
        const updated =data.filter((_, i) => i !== index);
        onChange(updated);
    }

    const updateExperience = (index,field,value) => {
        const updated =[...data];
        updated[index] = {...updated[index], [field]: value};
        onChange(updated);
    }

  return (
    <div className='space-y-4'>
      <div>
        <div className='flex items-center justify-between'>
        <div>
          <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Professional Experience</h3>
          <p className='text-sm text-gray-500'>Add your professional experience here</p>
        </div>
      </div>
      <button className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover: bg-purple-200 transition-colors disabled:opacity-50' onClick={addExperience}>
        <PlusIcon onClick={addExperience} className='size-4'/>
        Add Experience
      </button>
      </div>
      {data.length === 0 ? (
        <div className='text-center py-8'>
            <Briefcase className='mx-auto size-12 text-gray-400'/>
            <p className='mt-4 text-gray-500'>No experience added yet. Click the button above to add your first experience.</p>
        </div>
        ) : (
          <div className='space-y-6'>
            {data.map((experience, index) => (
                <div key={index} className='border border-gray-300 rounded-lg p-4 space-y-4'>   
                <div className='flex justify-between items-center'>
                    <h3>EXPERIENCE #{index + 1}</h3>
                    <button onClick={() => removeExperience(index)} className='text-red-500 hover:text-red-700 text-sm'>
                        <Trash className='size-4'/> Remove
                    </button>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <input value ={experience.company || ""} onChange={(e) => updateExperience(index, 'company', e.target.value)} type='text' placeholder='Company Name' className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'/>
                    <input value ={experience.position || ""} onChange={(e) => updateExperience(index, 'position', e.target.value)} type='text' placeholder='Position' className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'/>
                    <input value ={experience.start_date || ""} onChange={(e) => updateExperience(index, 'start_date', e.target.value)} type='text' placeholder='Start Date' className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'/>
                    <input value ={experience.end_date || ""} onChange={(e) => updateExperience(index, 'end_date', e.target.value)} type='text' placeholder='End Date' disabled={experience.is_current} className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'/>
                </div>
                <label> 
                <input type="checkbox" checked={experience.is_current || false} onChange={(e) => updateExperience(index, 'is_current', e.target.checked ? true : false) }
                className='rounded border-gray-300 text-blue-600 focus:ring-blue-500'/>
                <span className='ml-2 text-sm text-gray-700'>Currently Working Here</span> 
                </label>
                <div className='space-y-2 flex flex-col'>
                    <div className='flex justify-between items-center'>
                        <label className='text-sm font-medium text-gray-700'>Job Description</label>
                        </div>
                        <textarea value={experience.description || ""} rows={4} className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' placeholder='Describe your role and responsibilities...' onChange={(e) => updateExperience(index, 'description', e.target.value)}/>
                    </div>
                </div>
            ))}
            </div>  
        )}
    </div>
  )
}

export default ExperienceForm
