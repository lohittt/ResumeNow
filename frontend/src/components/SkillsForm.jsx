import { Sparkles } from 'lucide-react';
import React from 'react'

const SkillsForm = ({data, onChange}) => {
    const [newSkill, setNewSkill] = React.useState('');

    const addSkill = () => {
        if (newSkill.trim() && !data.includes(newSkill.trim())) {
            onChange([...data, newSkill.trim()]);
            setNewSkill('');
        }
    }

    const removeSkill = (index) => {
        const updated = data.filter((_, i) => i !== index);
        onChange(updated);
    }

   const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSkill();
        }
    };

  return (
    <div className='space-y-4'>
        <div className='flex items-center justify-between'>
            <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Skills</h3>
            <p className='text-sm text-gray-500'>Add your skills here</p>
      </div>
        <div className='flex gap-2'>
            <input type='text' placeholder='Add a skill' className='px-3 py-2 flex-1 border border-gray-300 ' onChange={(e) => setNewSkill(e.target.value)} value={newSkill} onKeyPress={handleKeyPress}/>
            <button className='px-3 py-2 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors disabled:opacity-50' onClick={addSkill} disabled={!newSkill.trim()}>Add</button>
        </div>
        {data.length > 0 ? (
            <div className='flex flex-wrap gap-2'>
                {data.map((skill, index) => (
                        <span key={index} className='flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm'>{skill}
                        <button onClick={() => removeSkill(index)} className='text-red-500 hover:text-red-700 text-sm'>×</button>
                        </span>
                ))}
            </div>
        ) : (
            <div className='flex flex-wrap gap-2'>
                <Sparkles className='size-4 text-purple-500'/>
                <p>No Skills Added</p>
                <p className='text-sm text-gray-500'>Click the button above to add your first skill.</p>
            </div>
        )}

        <div>
            <p className='text-sm text-gray-500'> Add 8-12 skills.Include both technical and soft skills.</p>
        </div>
    </div>
  )
}

export default SkillsForm
