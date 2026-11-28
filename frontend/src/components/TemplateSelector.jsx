import { Check, Layout } from 'lucide-react'
import React from 'react'

const TemplateSelector = ({ selectedTemplate, onChange }) => {

    const [isOpen, setIsOpen] = React.useState(false)
    
    const templates = [
        {id: 'classic', name: 'Classic', preview: 'A Classic template with a clean and professional layout.'},
        {id: 'modern', name: 'Modern', preview: 'A Modern template with a sleek and contemporary design.'},
        {id: 'minimal', name: 'Minimal', preview: 'A Minimal template with a simple and elegant look.'},
        {id: 'minimal-image', name: 'Minimal Image', preview: 'A Minimal template with an image section for a personal touch.'}
    ]

    
  return (
    <div className='relative'>
      <button onClick={() => setIsOpen(!isOpen)} className='flex items-center gap-2 text-sm text-blue-600 bg-gradient-to-r from-blue-100 to-blue-200 px-3 py-1 rounded-md hover:from-blue-200 hover:to-blue-300 transition-colors' >
        <Layout size={14}/> <span className='max-sm:hidden'>Template</span>
      </button>
      <div>
        {isOpen && (
            <div className='absolute top-10 left-0 bg-white shadow-lg border border-gray-200 rounded-md w-64 z-50'>
                {templates.map((template) => (
                    <div key={template.id} onClick={() => {onChange(template.id); setIsOpen(false)}} className={` relative p-3 cursor-pointer transition-all${selectedTemplate === template.id ? 'border-blue-500 bg-blue-100' : 'border-gray-200 hover:bg-gray-400 hover:bg-opacity-10'}`}>
                        {selectedTemplate === template.id && (
                            <div className='absolute top-2 right-2'>
                                <div className='size-5 bg-blue-400 ronded-full flex items-center justify-center'>
                                    <Check className='w-3 h-3 text-white-500'/>
                                </div>
                                </div>
                        )}
                        <div className='space-y-1'>
                            <h4 className='font-medium text-gray-800'>{template.name}</h4>
                            <div className='mt-2 p-2 bg-blue-50 rounded text-xs text-gray-600 italic'>{template.preview}</div>
                        </div>
                      </div>
                ))}
            </div>
        )}
      </div>
    </div>
  )
}

export default TemplateSelector
