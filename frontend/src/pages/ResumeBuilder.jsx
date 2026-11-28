import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { ArrowLeftIcon, User,FileText,Briefcase,GraduationCap,FolderIcon,Sparkles, ChevronLeft,ChevronRight} from 'lucide-react'
import PesonalInfoForm from '../components/PesonalInfoForm'
import { dummyResumeData } from '../assets/assets'
import ResumePreview from '../components/ResumePreview'
import TemplateSelector from '../components/TemplateSelector'


const ResumeBuilder = () => {

  const {resumeId} = useParams()

  const [resumeData, setResumeData] = React.useState({
    _id: '',
    title: '',
    personal_info: {},
    experience: [],
    education: [],
    project: [],
    skills: [],
    template: 'classic',
    accent_color: '#c51f1f',
    public: false,
  })
  
  const loadExistingResume = async () => {
    const resume = dummyResumeData.find((resume) => resume._id === resumeId)
    if (resume) {
      setResumeData(resume)
      document.title = resume.title
    }
  }

  const[activeSectionIndex, setActiveSectionIndex] = React.useState(0)
  const[removeBackground, setRemoveBackground] = React.useState(false)

  const sections = [{id: 'personal', title: 'Personal Info', icon: User},
    {id: 'summary', title: 'Summary', icon: FileText},
    {id: 'experience', title: 'Experience', icon: Briefcase},
    {id: 'education', title: 'Education', icon: GraduationCap},
    {id: 'projects', title: 'Projects', icon: FolderIcon},
    {id: 'skills', title: 'Skills', icon: Sparkles},

  ]
  const activeSection = sections[activeSectionIndex]


  useEffect(() => {
      loadExistingResume()
    }, [])

  return (
    <>
    <div className='max-w-7xl mx-auto px-4 py-6'>
      <Link to = {'/app'} className='inline-flex items gap-2 item-center text-gray-500 hover:text-gray-700'> 
      <ArrowLeftIcon className="size-4"/> Back to Dashboard
      </Link>
    </div>

    <div className='max-w-7xl mx-auto px-4 pb-8'>
      <div className='grid lg:grid-cols-12 gap-8'>
        {/* Left Column */}
        <div className='relative lg:col-span-5 rounded-lg overflow-hidden'>
         <div className='bg-white rounded-lg shadow-sm border border-dashed border-gray-300 p-6 pt-1'>
          <hr 
            className='absolute top-0 left-0 right-0 border-2 border-gray-200'
          />
          <hr className='absolute top-0 left-0 h-1 bg-gradient-to-r from-green-400 to-green-600 border-none transition-all duration-2000'
          style ={{width: '${activeSectionIndex * 100 / sections.length-1}%'}}/>

          {/* Section Tabs */}
          <div className='flex justify-between items-center mb-6 border-b border-gray-200 py-2'>

            <div>
              <TemplateSelector selectedTemplate={resumeData.template} onChange={(template) => setResumeData(prev => ({...prev, template}))}/>
            </div>
            <div className='flex items-center'>
              {activeSectionIndex !== 0 && (
                <button onClick={() => setActiveSectionIndex((prev) => Math.max(prev - 1,0))} className='flex items-center gap-1 p-3 rounded-lg text-sm font medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all disabled={activeSectionIndex === 0} '>
                  <ChevronLeft className='size-4'/> Back
                </button> )}
                <button onClick={() => setActiveSectionIndex((prev) => Math.min(prev + 1, sections.length - 1))} className={`flex items-center gap-1 p-3 rounded-lg text-sm font medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all ${activeSectionIndex === sections.length - 1 && 'opacity-50 ' }`}disabled={activeSectionIndex === sections.length - 1}>
                  <ChevronRight className='size-4'/> Next
                </button> 
            </div>
          </div>
          {/* Form Section */}
          <div className='space-y-6'>
            {activeSection.id === 'personal' && (
                <PesonalInfoForm data={resumeData.personal_info} onChange={(newData) => setResumeData(prev => ({...prev, personal_info: newData}))} removeBackground={removeBackground} setRemoveBackground={setRemoveBackground} />
            )}
          </div>
         </div> 
        </div>
        {/*Right Column */}
        <div className='lg:col-span-7 max-lg: mt-6'>
          <div>
            {/* --buttons-- */}
          </div>
          <ResumePreview data={resumeData} template={resumeData.template} accentColor={resumeData.accent_color} classes="p-6" />
        </div>
      </div>
    </div>
    </>
  )
}

export default ResumeBuilder
