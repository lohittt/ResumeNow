import { FilePenLineIcon, LoaderCircleIcon, PencilIcon, PlusIcon, TrashIcon, UploadCloud, UploadIcon, XIcon} from 'lucide-react'
import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import api from '../configs/api'
import pdfToText from 'react-pdftotext'
import toast from 'react-hot-toast'

const Dashboard = () => {

  const {token} = useSelector(state => state.auth)

  const colors = ["#F87171", "#FBBF24", "#34D399", "#60A5FA", "#A78BFA", "#F472B6"]

  const [ShowCreateResume, setShowCreateResume] = React.useState(false)
  const [title,setTitle] = useState('')
  const [resume,setResume] = useState(null)
  const [editResumeId,setEditResumeId] = useState('')
  const [ShowUploadResume, setShowUploadResume] = React.useState(false)

  const [allResumes, setAllResumes] = React.useState([])
  const [isLoading, setIsLoading] = React.useState(false)

  const navigate = useNavigate()

  const loadAllResumes = async () => {
    try{
      const {data} = await api.get('/api/resumes/all-resumes', {headers: {Authorization: `Bearer ${token}`}})
      setAllResumes(data.resumes)
    }catch(err){
      console.error(err?.response?.data?.message || "Something went wrong");
    }

  }

  const createResume = async (e) => {
   try{
    e.preventDefault();
    const {data} = await api.post('/api/resumes/create', {title}, {headers: {Authorization: `Bearer ${token}`}})
    setAllResumes(prevResumes => [...prevResumes, data.resume]);
    setShowCreateResume(false);
    setTitle('');
    navigate(`/app/builder/${data.resume._id}`)

   } catch (error) {
    console.error(error?.response?.data?.message || "Something went wrong");
   }
  }

  const uploadResume = async (e) => {
    e.preventDefault();
    if (!title.trim() || !resume) {
      toast.error('Enter a title and choose a PDF resume');
      return;
    }
    if (!resume.name.toLowerCase().endsWith('.pdf')) {
      toast.error('Please choose a PDF file');
      return;
    }

    setIsLoading(true);
    try {
        const resumeText = await pdfToText(resume);
        if (!resumeText.trim()) {
          throw new Error('No readable text found in this PDF');
        }
        const {data} = await api.post('/api/resumes/upload-resume', {title,resumeText}, {headers: {Authorization: `Bearer ${token}`}});
        setTitle('');
        setResume(null);
        setShowUploadResume(false);
        navigate(`/app/builder/${data.resume._id}`);
    }catch(error){
        toast.error(error?.response?.data?.message || error.message || 'Something went wrong');
    } finally {
        setIsLoading(false);
    }
}

  const editTitle = async (e) => {
    try{
      e.preventDefault();
      const {data} = await api.put(`/api/resumes/update/`, {resumeId: editResumeId, title}, {headers: {Authorization: `Bearer ${token}`}});
      setAllResumes(prevResumes => prevResumes.map(resume => resume._id === editResumeId ? {...resume, title: data.resume.title} : resume));
      setEditResumeId('');
      setTitle('');
      toast.success(data.message);
    }catch(err){
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  }

  const deleteResume = async (resumeId) => {
    try{
      const confirmDelete = window.confirm("Are you sure you want to delete this resume?");
      if (confirmDelete) {
        const {data} = await api.delete(`/api/resumes/delete/${resumeId}`, {headers: {Authorization: `Bearer ${token}`}});
        setAllResumes(prevResumes => prevResumes.filter(resume => resume._id !== resumeId));
        toast.success(data.message);
      }
    }catch(err){
      toast.error(err?.response?.data?.message || "Something went wrong");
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
                <input id='resumeUpload' type="file" accept=".pdf,application/pdf" onChange={(e) => setResume(e.target.files[0] || null)} className="hidden"
                />
              </div>
            <button disabled={isLoading} type="submit" className="w-full bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors disabled:opacity-50">
              {isLoading && <LoaderCircleIcon className="ml-2 inline-block animate-spin" size={16} />}
              {isLoading ? 'Uploading...' : 'Upload Resume'}
            </button>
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
