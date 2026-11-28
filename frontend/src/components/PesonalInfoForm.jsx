import React from 'react'
import { ArrowLeftIcon, User,FileText,Briefcase,GraduationCap,FolderIcon,Sparkles, ChevronLeft,ChevronRight, Mail, Phone, MapPin, BriefcaseBusiness} from 'lucide-react'

const PesonalInfoForm = ({data, onChange,removeBackground, setRemoveBackground}) => {

    const handleChange = (field, value) => {
        onChange && onChange({ ...data, [field]: value })
    }

    const fields = [
        {key: 'full_name', label: 'Full Name', icon: User, type: 'text', required: true},
        {key: 'email', label: 'Email Address', icon: Mail, type: 'email', required: true},
        {key: 'phone', label: 'Phone Number', icon: Phone, type: 'text', required: true},
        {key: 'location', label: 'Location', icon: MapPin, type: 'text', required: true},
        {key: 'profession', label: 'Professional Summary', icon: BriefcaseBusiness,type: 'text', required: true},
        {key: 'website', label: 'Personal Website', icon: Sparkles, type: 'url'}
    ]

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-800">Personal Information</h3>
      <p className="text-gray-600">Get your personal information right.</p>
      <div className='flex items-center gap-6 mt-4'>
        <label>
            {data.image ? (
                <img src={typeof data.image === 'string' ? data.image : URL.createObjectURL(data.image)} alt="Profile" className='w-24 h-24 rounded-full object-cover mt-4 ring-2 ring-slate-300 hover:opacity-80 '/>
            ) : (
                <div>
                <User className='size-12 p-2 border rounded-full'/>
                Upload Image
                </div> 
            )}
            <input type="file" accept="image/*" className='hidden' onChange={(e) => handleChange('image', e.target.files[0])}/>
        </label>
        {typeof data.image === 'object' && (
            <div className='flex flex-col gap-2 pl-2 text-sm'>
            <p>Remove Background</p>
            <label className='relative inline-flex items-center cursor-pointer'>
                <input type="checkbox" className='sr-only peer' checked={removeBackground} onChange={(e) => setRemoveBackground(prev => !prev)}/>
                <div className='w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600'></div>
                <span className='dot ml-3 text-sm font-medium text-gray-900'></span>
            </label>
            </div>
            )}
      </div>
      {fields.map((field) => {
        const Icon = field.icon
        return (
          <div key={field.key} className="space-y-1 mt-6">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <Icon className="size-4" />
                {field.label}
                {field.required && <span className="text-red-500">*</span>}
            </label>
            <input
              type={field.type}
              value={data[field.key] || ''}
              onChange={(e) => handleChange(field.key, e.target.value)}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
              placeholder={field.label.toLowerCase()} required={field.required}/>
          </div>
        )
      })}
    </div>
  )
}

export default PesonalInfoForm
