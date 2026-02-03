import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [newRequest, setNewRequest] = useState({ title: '', domain: '', description: '', expected_deliverables: '', visibility: 'public', deadline: '' });
  const [newSubmission, setNewSubmission] = useState({ 
    request_id: '', title: '', abstract: '', objectives: '', proposed_methodology: '', technology_stack: '', team_members: '' 
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const reqRes = await axios.get('/api/requests');
      const subRes = await axios.get('/api/submissions');
      setRequests(reqRes.data);
      setSubmissions(subRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/requests', newRequest);
      fetchData();
      setNewRequest({ title: '', domain: '', description: '', expected_deliverables: '', visibility: 'public', deadline: '' });
      toast.success('Project Request Created Successfully!');
    } catch (err) {
      toast.error('Error creating request');
    }
  };

  const handleSubmitIdea = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/submissions', newSubmission);
      fetchData();
      setNewSubmission({ request_id: '', title: '', abstract: '', objectives: '', proposed_methodology: '', technology_stack: '', team_members: '' });
      toast.success('Project Idea Submitted Successfully!');
    } catch (err) {
      toast.error('Error submitting idea');
    }
  };

  const handleReview = async (id, status) => {
    try {
        await axios.put(`/api/submissions/${id}/status`, { status });
        fetchData();
        toast.success(`Submission ${status} successfully`);
    } catch(err) {
        toast.error('Error updating status');
    }
  }

  const handleFileUpload = async (e, submissionId) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('pdf', file);

    try {
      await toast.promise(
        axios.post(`/api/submissions/${submissionId}/upload`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        }),
        {
            loading: 'Uploading file...',
            success: 'File uploaded! AI Analysis in progress...',
            error: (err) => err.response?.data?.message || 'Error uploading file'
        }
      );
      fetchData();
    } catch (err) {
      // Error handled by toast
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      
      {/* FACULTY VIEW */}
      {user.role === 'faculty' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Create Project Request</h2>
            <form onSubmit={handleCreateRequest}>
              <input className="w-full mb-2 p-2 border" placeholder="Title" value={newRequest.title} onChange={e => setNewRequest({...newRequest, title: e.target.value})} required />
              <input className="w-full mb-2 p-2 border" placeholder="Domain" value={newRequest.domain} onChange={e => setNewRequest({...newRequest, domain: e.target.value})} required />
              <textarea className="w-full mb-2 p-2 border" placeholder="Description" value={newRequest.description} onChange={e => setNewRequest({...newRequest, description: e.target.value})} required />
              <textarea className="w-full mb-2 p-2 border" placeholder="Expected Deliverables" value={newRequest.expected_deliverables} onChange={e => setNewRequest({...newRequest, expected_deliverables: e.target.value})} required />
              <input type="date" className="w-full mb-2 p-2 border" value={newRequest.deadline} onChange={e => setNewRequest({...newRequest, deadline: e.target.value})} />
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Create Request</button>
            </form>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Student Submissions</h2>
            {submissions.map(sub => (
              <div key={sub._id} className="border-b py-2">
                <h3 className="font-bold">{sub.title} (by {sub.student?.name} - {sub.student?.roll_number})</h3>
                <p className="text-sm"><strong>Abstract:</strong> {sub.abstract}</p>
                <p className="text-sm"><strong>Methodology:</strong> {sub.proposed_methodology}</p>
                <p className="text-sm"><strong>Tech Stack:</strong> {sub.technology_stack}</p>
                <p className="text-sm text-gray-500">Status: <span className={`font-bold ${sub.status === 'approved' ? 'text-green-600' : 'text-yellow-600'}`}>{sub.status}</span></p>
                
                {/* AI Analysis Display for Faculty */}
                {sub.versions && sub.versions.length > 0 && (
                  <div className="mt-2 bg-gray-50 p-2 text-sm border rounded">
                     <p className="font-bold text-blue-600">Latest AI Analysis (v{sub.versions[sub.versions.length-1].version_number}):</p>
                     <p>Grade: {sub.versions[sub.versions.length-1].ai_analysis?.final_grade_percentage}%</p>
                     <p>Alignment: {sub.versions[sub.versions.length-1].ai_analysis?.alignment_score}/100</p>
                     <p>Faculty Feedback: {sub.versions[sub.versions.length-1].ai_analysis?.faculty_feedback}</p>
                  </div>
                )}

                {sub.status === 'pending' && (
                    <div className="mt-2 space-x-2">
                        <button onClick={() => handleReview(sub._id, 'approved')} className="bg-green-500 text-white px-2 py-1 text-sm rounded">Approve</button>
                        <button onClick={() => handleReview(sub._id, 'rejected')} className="bg-red-500 text-white px-2 py-1 text-sm rounded">Reject</button>
                    </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STUDENT VIEW */}
      {user.role === 'student' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Submit Project Idea</h2>
            <form onSubmit={handleSubmitIdea}>
              <select className="w-full mb-2 p-2 border" value={newSubmission.request_id} onChange={e => setNewSubmission({...newSubmission, request_id: e.target.value})} required>
                <option value="">Select Faculty Request</option>
                {requests.map(req => <option key={req._id} value={req._id}>{req.title}</option>)}
              </select>
              <input className="w-full mb-2 p-2 border" placeholder="Project Title" value={newSubmission.title} onChange={e => setNewSubmission({...newSubmission, title: e.target.value})} required />
              <textarea className="w-full mb-2 p-2 border" placeholder="Abstract" value={newSubmission.abstract} onChange={e => setNewSubmission({...newSubmission, abstract: e.target.value})} required />
              <textarea className="w-full mb-2 p-2 border" placeholder="Objectives" value={newSubmission.objectives} onChange={e => setNewSubmission({...newSubmission, objectives: e.target.value})} required />
              <textarea className="w-full mb-2 p-2 border" placeholder="Proposed Methodology" value={newSubmission.proposed_methodology} onChange={e => setNewSubmission({...newSubmission, proposed_methodology: e.target.value})} required />
              <input className="w-full mb-2 p-2 border" placeholder="Technology Stack" value={newSubmission.technology_stack} onChange={e => setNewSubmission({...newSubmission, technology_stack: e.target.value})} required />
              <input className="w-full mb-2 p-2 border" placeholder="Team Members (if applicable)" value={newSubmission.team_members} onChange={e => setNewSubmission({...newSubmission, team_members: e.target.value})} />
              <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Submit Idea</button>
            </form>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">My Submissions</h2>
            {submissions.map(sub => (
              <div key={sub._id} className="border-b py-4">
                <h3 className="font-bold text-lg">{sub.title}</h3>
                <p>Status: <span className={`font-bold ${sub.status === 'approved' ? 'text-green-600' : 'text-yellow-600'}`}>{sub.status}</span></p>
                
                {sub.status === 'approved' && (
                  <div className="mt-4 border-t pt-2">
                    <h4 className="font-semibold mb-2">Upload Final Report (PDF)</h4>
                    <input type="file" accept="application/pdf" onChange={(e) => handleFileUpload(e, sub._id)} className="mb-2" />
                    
                    {sub.versions && sub.versions.length > 0 && (
                      <div className="mt-4 bg-gray-50 p-3 rounded">
                        <h5 className="font-bold text-blue-800">Latest AI Analysis Report</h5>
                        {(() => {
                          const latest = sub.versions[sub.versions.length - 1];
                          const analysis = latest.ai_analysis;
                          return (
                            <div className="text-sm space-y-2 mt-2">
                                <div className="flex justify-between border-b pb-1">
                                    <span><strong>Version:</strong> {latest.version_number}</span>
                                    <span><strong>Grade:</strong> {analysis?.final_grade_percentage}%</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div><strong>Quality Score:</strong> {analysis?.quality_score}/100</div>
                                    <div><strong>Alignment Score:</strong> {analysis?.alignment_score}/100</div>
                                </div>
                                
                                <div className="mt-2">
                                    <strong>Section Analysis:</strong>
                                    <ul className="list-disc pl-5 mt-1">
                                        {Object.entries(analysis?.sections || {}).map(([key, val]) => (
                                            <li key={key} className={val.present ? 'text-green-700' : 'text-red-600'}>
                                                <span className="capitalize">{key.replace('_', ' ')}</span>: {val.score}/100 - {val.feedback}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-2 p-2 bg-blue-100 rounded text-blue-900">
                                    <strong>AI Feedback:</strong> {analysis?.student_feedback}
                                </div>
                            </div>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
