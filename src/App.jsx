import { useState } from 'react'
import "./styles/App.css"
import { BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Subject_Management from './pages/Subject_Management'
import Batch_management from './pages/Batch_management'
import Student_Management from './pages/Student_Management'
import Course_Management from './pages/Course_Management'
import Sidebar from './components/Sidebar'
import { AppProvider } from './context/AppProvider'

function App() {

return(
  <>
  <h1 className="Training_title">Training Management</h1>

  
  <Router> 
    <div className='sideflex'> 
  <Sidebar/>
    <Routes className="Flexing">
      <Route index element={<Dashboard/>}/>
      <Route path="/Subjects" element={<Subject_Management/>}/>
      <Route path="/Courses" element={<Course_Management/>}/>
      <Route path="/Batches" element={<Batch_management/>}/>
      <Route path="/Students" element={<Student_Management/>}/>
    </Routes>
    </div>
  </Router>
  
  </>
)
}
  

export default App
