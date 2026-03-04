import { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

  //default subjects
  const defaultSubjects = [
    { No: "s1", subject: "HTML" },
    { No: "s2", subject: "CSS" },
    { No: "s3", subject: "Javascript" },
    { No: "s4", subject: "React" },
    { No: "s5", subject:"Java"},
    { No: "s6", subject:"Spring"},
    { No: "s7", subject:"Mysql"},
    { No: "s8", subject:"Python"},
    { No: "s9", subject:"Django"},

  ];

  const [subjectarray, setsubjectarray] = useState(() => {
    const stored = localStorage.getItem("new_subjects_list");
    return stored ? JSON.parse(stored) : defaultSubjects;
  });

  //default courses
  const defaultCourses = [
    {No: "c1",Course: "Frontend",Subject: ["s1", "s2", "s3", "s4"]},
    {No:"c2",Course:"Java Backend",Subject:["s5","s6","s7"]},
    {No:"c3",Course:"Python",Subject:["s1", "s2", "s3", "s4","s8","s9","s7"]}
  ];

  const [coursearrays, setCoursearrays] = useState(() => {
    const stored = localStorage.getItem("new_courses_list");
    return stored ? JSON.parse(stored) : defaultCourses;
  });

  //default Batch

  const defaultBatches = [
    {
      No: "b1",
      batch: "Fs-mor-10.00am",
      courseId: "c1",
      start: "2025-02-20",
      end: "2025-12-15",
    },

    {
      No:"b2",
      batch:"Fs-eve-5.00pm",
      courseId:"c2",
      start:"2025-03-10",
      end:"2025-11-12",
    }
  ];

  const [Batcharray, setBatcharray] = useState(() => {
    const stored = localStorage.getItem("new_batch_list");
    return stored ? JSON.parse(stored) : defaultBatches;
  });

  //default student

  const defaultStudents = [
    {No: "st1",name: "Vijay",courseId:"c1",batchId: "b2"}
  ];

  const [studentarray, setStudentarray] = useState(() => {
    const stored = localStorage.getItem("new_student_list");
    return stored ? JSON.parse(stored) : defaultStudents;
  });

  //useEffect

    //subjectarray
  useEffect(() => {
    if (subjectarray.length === 0) {
      localStorage.removeItem("new_subjects_list");
    } else {
      localStorage.setItem("new_subjects_list",JSON.stringify(subjectarray));
    }
  }, [subjectarray]);

  //couresarray
  useEffect(() => {
    if (coursearrays.length === 0){
      localStorage.removeItem("new_courses_list")
    }else{
    localStorage.setItem("new_courses_list", JSON.stringify(coursearrays));
    }
  }, [coursearrays]);


  //Batcharray
  useEffect(() => {
    if (Batcharray.length === 0){
      localStorage.removeItem("new_batch_list")
    }else{
    localStorage.setItem("new_batch_list", JSON.stringify(Batcharray));
    }}, [Batcharray]);


  //studentarray
  useEffect(() => {
    if(studentarray.length === 0){
      localStorage.removeItem("new_student_list")
    }else{
    localStorage.setItem("new_student_list", JSON.stringify(studentarray));
  }}, [studentarray]);

  return (
    <AppContext.Provider
      value={{
        subjectarray,
        setsubjectarray,
        coursearrays,
        setCoursearrays,
        Batcharray,
        setBatcharray,
        studentarray,
        setStudentarray
      }}
    >
      {children}
    </AppContext.Provider>
  );
};