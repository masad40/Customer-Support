import "./App.css";
import Navbar from "./assets/components/navbar/Navbar";
import Hero from "./assets/components/hero/hero";
import CardContainer from "./assets/components/cardContainer/CardContainer";
import { Suspense, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from "react";
import Footer from "./assets/components/footer/Footer";

function App() {
  const [taskData, setTaskData] = useState([]);
  const [progress, setProgress] = useState(0);
  const [taskStatus, setTaskStatus] = useState([]);
  const [completedTaskk, setCompletedTaskk] = useState([]);
  const [resolved, setResolved] = useState(0);

  useEffect(() => {
    const res = fetch("/data/data.json");
    res
      .then((res) => res.json())
      .then((data) => {
        setTaskData(data);
      });
  }, []);
  // console.log(taskData);
  const removeTask =(t) =>{
    const filteredData = taskData.filter(tsk=>tsk.id!==t.id)
    setTaskData(filteredData)
    
  }
  
  return (
    <>
      <Navbar></Navbar>
      <main className="bg-gray-100 pb-30">
        <Hero progress={progress} resolved={resolved}></Hero>
        <Suspense
          fallback={
            <div className="max-w-[1200px] mt-50 mx-auto flex justify-center items-center">
              <span className="loading loading-spinner  text-black h-20 w-20"></span>
            </div>
          }
        >
          <CardContainer
            progress={progress}
            taskStatus={taskStatus}
            setTaskStatus={setTaskStatus}
            setProgress={setProgress}
            taskData={taskData}
            setTaskData={setTaskData}
            setResolved={setResolved}
            resolved={resolved}
            setCompletedTaskk={setCompletedTaskk}
            completedTaskk={completedTaskk}
            removeTask={removeTask}
          ></CardContainer>
        </Suspense>
      </main>
      <Footer></Footer>


      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
}

export default App;
