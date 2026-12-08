import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { ArrowLeftIcon, User,FileText,Briefcase,GraduationCap,FolderIcon,Sparkles, ChevronLeft,ChevronRight, Share2Icon, EyeIcon, EyeOffIcon, Download} from 'lucide-react'
import PesonalInfoForm from '../components/PesonalInfoForm'
import ProfessionalSummaryForm from '../components/ProfessionalSummaryForm'
import { dummyResumeData } from '../assets/assets'
import ExperienceForm from '../components/ExperienceForm'
import EducationForm from '../components/EducationForm'
import ProjectForm from '../components/ProjectForm'
import SkillsForm from '../components/SkillsForm'
import ResumePreview from '../components/ResumePreview'
import TemplateSelector from '../components/TemplateSelector'
import api from '../configs/api'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'


const ResumeBuilder = () => {

  const {resumeId} = useParams()

  const {token} = useSelector(state => state.auth)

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
    try {
      const {data} = await api.get(`/api/resumes/get/${resumeId}`, {headers: {Authorization: `Bearer ${token}`}});
      if(data.resume){
      const resume = data.resume
      setResumeData({
        ...resume,
        experience: resume.experiences || [],
        project: resume.projects || [],
      })
      document.title = resume.title
    }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Unable to load this resume');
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

  const changeResumeVisibility = async () => {
    try{
      const formData = new FormData();
      formData.append('resumeId', resumeData._id);
      formData.append('resumeData', JSON.stringify({public: !resumeData.public}));
      const {data} = await api.put(`/api/resumes/update/${resumeData._id}`, formData, {headers: {Authorization: `Bearer ${token}`}});
      setResumeData(prev => ({...prev, public: !prev.public}));
      toast.success(data.message);
    }catch(err){
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  }

  const handleShare = () => {
    const frontendUrl = window.location.href.split('/app')[0];
    const resumeUrl = frontendUrl + '/resume/' + resumeData._id;

    if(navigator.share) {
      navigator.share({
        url: resumeUrl,text: 'Check out my resume!',
      })
    }
    else{
      alert('Sharing is not supported in this browser. Please copy the link manually: ' + resumeUrl);
    }
  }

  const downloadResume = () => {
    window.print();
  }

  const saveResume = async () => {
    try{
      let updatedResumeData = structuredClone(resumeData);

      if(typeof resumeData.personal_info.image === 'object'){
        delete updatedResumeData.personal_info.image;
      }

      const formData = new FormData();
      formData.append('resumeId', resumeData._id);
      formData.append('resumeData', JSON.stringify(updatedResumeData));
      removeBackground && formData.append('removeBackground', 'true');
      typeof resumeData.personal_info.image === 'object' && formData.append('image', resumeData.personal_info.image);

      const {data} = await api.put(`/api/resumes/update/${resumeData._id}`, formData, {headers: {Authorization: `Bearer ${token}`}});
      setResumeData(prev => ({...prev, ...updatedResumeData}));
      toast.success(data.message);
    }catch(error){
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  }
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
         <div className='bg-white rounded-lg shadow-sm border border-gray-300 p-6 pt-1'>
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
            {activeSection.id === 'summary' && (
              <ProfessionalSummaryForm data={resumeData.professional_summary} onChange={(newData) => setResumeData(prev => ({...prev, professional_summary: newData}))} />
            )}
            {activeSection.id === 'experience' && (
              <ExperienceForm data={resumeData.experience} onChange={(newData) => setResumeData(prev => ({...prev, experience: newData}))} />
            )}
            {activeSection.id === 'education' && (
              <EducationForm data={resumeData.education} onChange={(newData) => setResumeData(prev => ({...prev, education: newData}))} />
            )}
            {activeSection.id === 'projects' && (
              <ProjectForm data={resumeData.project} onChange={(newData) => setResumeData(prev => ({...prev, project: newData}))} />
            )}
            {activeSection.id === 'skills' && (
              <SkillsForm data={resumeData.skills} onChange={(newData) => setResumeData(prev => ({...prev, skills: newData}))} />
            )}

          </div>
          <button onClick={() => {toast.promise(saveResume,{loading: 'Saving...', success: 'Changes saved successfully!', error: 'Failed to save changes.'})}} className='bg-gradient-to-br from-green-400 to-green-600 text-gray-100 ring hover:ring green-300 transition-all rounded-md px-4 py-2 mt-6 w-full'>Save Changes</button>
         </div> 
        </div>
        {/*Right Column */}
   <div className="lg:col-span-7 max-lg:mt-6">
    <div className="relative w-full">
      {/* Background Gradient */}
    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-green-400 to-green-600 opacity-10 pointer-events-none" />
    {/* Action Buttons */}
    <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
      {resumeData.public && (
        <button onClick={handleShare} className="flex items-center gap-1.5 rounded-lg border border-green-200 bg-white px-3 py-2 text-sm font-medium text-green-700 shadow-sm transition-all duration-200 hover:bg-green-50 hover:shadow-md">
          <Share2Icon className="size-4" />
        </button>
      )}

      <button onClick={changeResumeVisibility} className="flex items-center gap-1.5 rounded-lg border border-green-200 bg-white px-3 py-2 text-sm font-medium text-green-700 shadow-sm transition-all duration-200 hover:bg-green-50 hover:shadow-md">
        {resumeData.public ? (
          <EyeIcon className="size-4" />
        ) : (
          <EyeOffIcon className="size-4" />
        )}
        {resumeData.public ? 'Public' : 'Private'}
      </button>

      <button onClick={downloadResume} className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:bg-gray-50 hover:shadow-md">
        <Download className="size-4" />
        Download
      </button>

    </div>

  </div>

  <ResumePreview
    data={resumeData}
    template={resumeData.template}
    accentColor={resumeData.accent_color}
    classes="p-6"
  />
</div>

      </div>
    </div>
    </>
  )
}

export default ResumeBuilder
