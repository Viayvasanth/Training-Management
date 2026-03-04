import '../styles/subject.css'
import { useContext, useState } from "react";
import { AppContext } from "../context/AppProvider";
import { v4 as uuidv4 } from "uuid";

const Subject_Management = () => {

  const { subjectarray, setsubjectarray, coursearrays } =
    useContext(AppContext);

  const [Subjects, setSubjects] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Subjects.trim()) {
      const newSubject = {
        No: uuidv4(),
        subject: Subjects
      };

      setsubjectarray(prev => [...prev, newSubject]);
      setSubjects("");
    }
  };

  const Delete = (id) => {

    const isUsed = coursearrays.some(course =>
      course.Subject &&
      Array.isArray(course.Subject) &&
      course.Subject.includes(id)
    );

    if (isUsed) {
      alert("Cannot delete. Subject linked to a course.");
      return;
      
    }

    if (window.confirm("Are you sure?")) {
      setsubjectarray(prev =>
        prev.filter(item => item.No !== id)
      );
    }
  };

  const clearAll = () => {
    if (window.confirm("Clear all subjects?")) {
      setsubjectarray([]);
      localStorage.removeItem("new_subjects_list");
    }
  };
  
    return (
      <>
        {/* SUbject Mangement */}
      <div className='Subject'>
      <h1>Subject Management</h1>
        <form  className='subject' onSubmit={handleSubmit} >
        <label>Enter Subject : &nbsp;
        <input type="text" placeholder="Enter..." value={Subjects} onChange={(e)=>{setSubjects(e.target.value)}} />
        </label>
        <button className="Add" type='submit'>Add Subject</button>
        </form>

        <div className='clear'>
        <h3>Current Subject</h3>
          {subjectarray.length > 0 && (
            <button onClick={clearAll} className='btn-clear'>
              Clear All
            </button>
          )}
        </div>
  
            <table>
              <thead>
              <tr>
                <th>No</th>
                <th>Subjects</th>
                <th>Action</th>              
              </tr>
              </thead>            
              <tbody>
              {subjectarray.length > 0 ? (
              subjectarray.map((subarr,index)=>(
              <tr key={subarr.No}>              
                  <td>{index+1}</td>
                  <td>{subarr.subject}</td>
                  <td><button className='Delete' onClick={() => Delete(subarr.No)}>Delete</button></td>
              </tr>           
              ))
            ) :(
              <tr>
              <td colSpan="6" style={{ textAlign: 'center', padding: '10px' }}>No Subjects available.</td>
            </tr>
            )}
             </tbody>
            </table>
            </div>
         
      </>
    )
  }

export default Subject_Management
