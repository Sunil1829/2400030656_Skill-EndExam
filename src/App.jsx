import React, {useState} from "react";
export default function App(){
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-6">
        <Header />
        <StudentFeedbackForm />
      </div>
    </div>
  );
}
function Header(){
  return (
    <div className="mb-4">
      <h1 className="text-2xl font-semibold">Student Feedback Form</h1>
      <p className="text-sm text-slate-500">Provide feedback for a course and optionally upload a file</p>
    </div>
  );
}
function StudentFeedbackForm(){
  const [name,setName] = useState("");
  const [course,setCourse] = useState("");
  const [rating,setRating] = useState("");
  const [comments,setComments] = useState("");
  const [file,setFile] = useState(null);
  const [success,setSuccess] = useState("");
  const [errors,setErrors] = useState({});
  const validate = ()=>{
    const e = {};
    if(!name.trim()) e.name = "Name is required";
    if(!course.trim()) e.course = "Course is required";
    const r = Number(rating);
    if(!rating || isNaN(r) || r<1 || r>5) e.rating = "Rating must be 1 to 5";
    return e;
  };
  const handleFile = (ev)=>{
    const f = ev.target.files && ev.target.files[0] ? ev.target.files[0] : null;
    if(f && f.size > 5*1024*1024) return setErrors(prev=>({...prev,file:"File must be under 5MB"}));
    setErrors(prev=>{const p = {...prev}; delete p.file; return p;});
    setFile(f);
  };
  const handleSubmit = (ev)=>{
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if(Object.keys(e).length) return;
    const payload = {name,course,rating,comments,fileName:file?file.name:null,submittedAt:new Date().toISOString()};
    const logs = JSON.parse(localStorage.getItem('feedback_logs')||'[]');
    logs.push(payload);
    localStorage.setItem('feedback_logs',JSON.stringify(logs));
    console.log('feedback',payload);
    setSuccess('Feedback submitted successfully');
    setName('');setCourse('');setRating('');setComments('');setFile(null);
    setTimeout(()=>setSuccess(''),4000);
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} className="mt-1 block w-full rounded-md border px-3 py-2" name="name" />
        {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium">Course</label>
        <input value={course} onChange={e=>setCourse(e.target.value)} className="mt-1 block w-full rounded-md border px-3 py-2" name="course" />
        {errors.course && <p className="text-xs text-red-600 mt-1">{errors.course}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium">Rating (1-5)</label>
        <input value={rating} onChange={e=>setRating(e.target.value)} type="number" min="1" max="5" className="mt-1 block w-28 rounded-md border px-3 py-2" name="rating" />
        {errors.rating && <p className="text-xs text-red-600 mt-1">{errors.rating}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium">Comments</label>
        <textarea value={comments} onChange={e=>setComments(e.target.value)} className="mt-1 block w-full rounded-md border px-3 py-2 h-24" name="comments" />
      </div>
      <div>
        <label className="block text-sm font-medium">Upload file</label>
        <input onChange={handleFile} type="file" className="mt-1" name="file" />
        {file && <p className="text-xs text-slate-600 mt-1">Selected file: {file.name}</p>}
        {errors.file && <p className="text-xs text-red-600 mt-1">{errors.file}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Submit</button>
        <button type="button" onClick={()=>{
          const logs = JSON.parse(localStorage.getItem('feedback_logs')||'[]');
          alert(JSON.stringify(logs, null, 2));
        }} className="px-3 py-2 border rounded-md">View Logs</button>
      </div>
      {success && <p className="text-sm text-green-600">{success}</p>}
    </form>
  );
}
