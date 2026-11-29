import { GraduationCap,Trash,PlusIcon } from 'lucide-react';
import React from 'react'

const EducationForm = ({data, onChange}) => {

     const addEducation = () => {
        const newEducation = {
            institution: '',
            degree: '',
            field: '',
            graduation_date: '',
            gpa: ''
        };
        onChange([...data, newEducation]);
    }

    const removeEducation = (index) => {
        const updated =data.filter((_, i) => i !== index);
        onChange(updated);
    }

    const updateEducation = (index,field,value) => {
        const updated =[...data];
        updated[index] = {...updated[index], [field]: value};
        onChange(updated);
    }

  return (
    <div className='space-y-4'>
      <div>
        <div className='flex items-center justify-between'>
        <div>
          <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Education</h3>
          <p className='text-sm text-gray-500'>Add your educational background here</p>
        </div>
      </div>
      <button className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover: bg-purple-200 transition-colors disabled:opacity-50' onClick={addEducation}>
        <PlusIcon onClick={addEducation} className='size-4'/>
        Add Education
      </button>
      </div>
      {data.length === 0 ? (
        <div className='text-center py-8'>
            <GraduationCap className='mx-auto size-12 text-gray-400'/>
            <p className='mt-4 text-gray-500'>No education added yet. Click the button above to add your first education.</p>
        </div>
        ) : (
          <div className='space-y-6'>
            {data.map((education, index) => (
                <div key={index} className='border border-gray-300 rounded-lg p-4 space-y-4'>   
                <div className='flex justify-between items-center'>
                    <h3>EDUCATION #{index + 1}</h3>
                    <button onClick={() => removeEducation(index)} className='text-red-500 hover:text-red-700 text-sm'>
                        <Trash className='size-4'/> Remove
                    </button>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <input value ={education.institution || ""} onChange={(e) => updateEducation(index, 'institution', e.target.value)} type='text' placeholder='Institution Name' className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'/>
                    <input value ={education.degree || ""} onChange={(e) => updateEducation(index, 'degree', e.target.value)} type='text' placeholder='Degree' className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'/>
                    <input value ={education.field || ""} onChange={(e) => updateEducation(index, 'field', e.target.value)} type='text' placeholder='Field of Study' className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'/>
                    <input value ={education.graduation_date || ""} onChange={(e) => updateEducation(index, 'graduation_date', e.target.value)} type='text' placeholder='Graduation Date' className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'/>
                </div>

                <input type="text" value={education.gpa || ""} onChange={(e) => updateEducation(index, 'gpa', e.target.value)} placeholder='GPA' className='rounded border-gray-300 text-blue-600 focus:ring-blue-500'/>


                </div>
            ))}
            </div>  
        )}
    </div>
  )
}

export default EducationForm
