import { FilePenLineIcon, PencilIcon, PlusIcon, TrashIcon, UploadCloud, UploadIcon, XIcon} from 'lucide-react'
import React from 'react'
import { useState } from 'react'
import { dummyResumeData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {

  const colors = ["#F87171", "#FBBF24", "#34D399", "#60A5FA", "#A78BFA", "#F472B6"]

  const [ShowCreateResume, setShowCreateResume] = React.useState(false)
  const [title,setTitle] = useState(null)
  const [resume,setResume] = useState(null)
  const [editResumeId,setEditResumeId] = useState(null)
  const [ShowUploadResume, setShowUploadResume] = React.useState(false)

  const [allResumes, setAllResumes] = React.useState([])

  const navigate = useNavigate()

  const loadAllResumes = async () => {
    setAllResumes(dummyResumeData)
  }

  const createResume = async (e) => {
    e.preventDefault();
    setShowCreateResume(false)
    navigate(`/app/builder/res123`)
  }

  const uploadResume = async (e) => {
    e.preventDefault();
    setShowUploadResume(false)
    navigate(`/app/builder/res123`)
  }

  const editTitle = async (e) => {
    e.preventDefault();
    if (editResumeId) {
      setAllResumes(prevResumes => prevResumes.map(resume => {
        if (resume._id === editResumeId) {
          return { ...resume, title };
        }
        return resume;
      }));
      setEditResumeId(null);
      setTitle(null);
    }
  }

  const deleteResume = async (resumeId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this resume?");
    if (confirmDelete) {
      setAllResumes(prevResumes => prevResumes.filter(resume => resume._id !== resumeId));
    }
  }

  React.useEffect(() => {
    loadAllResumes()
  }, [])

   return (
    <>
    <div>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <p className="text-gray-700 text-lg sm:text-xl">Welcome, Rio</p>
        <div className="mt-4 flex gap-4">

          <button onClick={() => setShowCreateResume(true)} className="flex items-center gap-2 bg-white border border-gray-300/60 px-4 py-2 rounded-md hover:bg-gray-100 transition-colors">
            <PlusIcon size={16} color="#6B7280 " />
            <p className="text-gray-700 ">Create Resume</p>
          </button>
          
          <button onClick={() => setShowUploadResume(true)} className="flex items-center gap-2 bg-white border border-gray-300/60 px-4 py-2 rounded-md hover:bg-gray-100 transition-colors">
            <UploadIcon size={16} color="#6B7280 " />
            <p className="text-gray-700 ">Upload Existing Resume</p>
          </button>
          
          
        </div>
        <hr className="my-6 border-gray-300/60" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allResumes.map((resume, index)=>{
            const baseColor = colors[index % colors.length];
            return(
              <button key={index} onClick ={()=> navigate(`/app/builder/${resume._id}`)} className="flex flex-col items-start gap-2 bg-white border border-gray-300/60 px-4 py-2 rounded-md hover:bg-gray-100 transition-colors">
                <FilePenLineIcon size={16} color={baseColor} />
                <p className="text-gray-700">{resume.title}</p>
                <p>Updated on {new Date(resume.updatedAt).toLocaleDateString()}</p>
                <div onClick={(e) => e.stopPropagation()} className="flex gap-2 mt-2 ">
                 <TrashIcon onClick={()=> deleteResume(resume._id)} className="flex-shrink-0 mt-3 ml-3"/>
                 <PencilIcon onClick={()=> {setEditResumeId(resume._id); setTitle(resume.title)}} className="flex-shrink-0 mt-3 ml-3"/>
                </div>
                </button>
            )
          })}
        </div>

        {ShowCreateResume && (
          <form onSubmit= {createResume} onClick={()=> setShowCreateResume(false)} className="fixed inset-0 flex items-center justify-center cursor-pointer bg-black bg-opacity-50 z-50">
            <div onClick={(e) => e.stopPropagation()} className="bg-white p-6 rounded-md w-96 relative x-0 y-0">
              <h2 className="text-lg font-medium mb-4">Create Resume</h2>
              <input onChange={(e)=> {setTitle(e.target.value)}} value={title}type="text" placeholder="Enter Resume Title" className="w-full border border-gray-300/60 rounded-md px-3 py-2 mb-4" />
              <button type="submit" className="w-full bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors">Create Resume</button>
              <XIcon className="absolute top-2 right-2 cursor-pointer" onClick={() => { setShowCreateResume(false); setTitle('')}}/>
            </div>
          </form>
        )}

        {ShowUploadResume && (
          <form onSubmit={uploadResume} onClick={()=> setShowUploadResume(false)} className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div onClick={(e) => e.stopPropagation()} className="bg-white p-6 rounded-md w-96 relative x-0 y-0">
              <h2 className="text-lg font-medium mb-4">Upload Resume</h2>
              <input onChange={(e)=> {setTitle(e.target.value)}} value={title} type="text" placeholder="Enter Resume Title" className="w-full border border-gray-300/60 rounded-md px-3 py-2 mb-4" />
              <div>
                <label htmlFor="resumeUpload" className="text-gray-700 block text-sm">Choose Resume File
                <div className="flex items-col items-center justify-center gap-2 border group text-slate-400 border-slate-400 border-dashed rounded-md px-3 py-2 mb-4 cursor-pointer hover:bg-gray-100 transition-colors">
                  {resume ? (
                    <p className='text-green-500'>{resume.name}</p>
                  ) : (<>
                  <UploadCloud className='size-14 stroke-1'/>    
                    </>
                    )}
                </div>
                </label>
                <input id='resumeUpload' type="file" accept=".pdf,.doc,.docx" onChange={(e) => setResume(e.target.files[0])} className="hidden" 
                />
              </div>
            <button type="submit" className="w-full bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors">Upload Resume</button>
              <XIcon className="absolute top-2 right-2 cursor-pointer" onClick={() => { setShowUploadResume(false); setTitle('')}}/>
            </div>
          </form>
        )}

        {editResumeId && (
          <form onSubmit= {editTitle} onClick={()=> setEditResumeId('')} className="fixed inset-0 flex items-center justify-center cursor-pointer bg-black bg-opacity-50 z-50">
            <div onClick={(e) => e.stopPropagation()} className="bg-white p-6 rounded-md w-96 relative x-0 y-0">
              <h2 className="text-lg font-medium mb-4">Edit Resume Title</h2>
              <input onChange={(e)=> {setTitle(e.target.value)}} value={title} type="text" placeholder="Enter Resume Title" className="w-full border border-gray-300/60 rounded-md px-3 py-2 mb-4" />
              <button type="submit" className="w-full bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors">Edit Resume</button>
              <XIcon className="absolute top-2 right-2 cursor-pointer" onClick={() => { setEditResumeId(''); setTitle('')}}/>
            </div>
          </form>
        )}

      </div>
    </div>
    </>
  )
}

export default Dashboard
