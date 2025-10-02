
import React from 'react';
import { toast } from 'react-toastify';

const StatusCard = ({task,setProgress,progress,setResolved,resolved,setCompletedTaskk,completedTaskk,removeTask, setTaskStatus , taskStatus}) => {
    // console.log(taskStatus );
    
    return (
        <div>
            
            <div className="">
                <div className="w-[400px] p-3 bg-white rounded-lg space-y-3 mt-5">
                    <p className="font-bold text-[18px]">{task.title}</p>
                    <button onClick={()=>{
                        setProgress(progress-1)
                        setResolved(resolved+1)
                        setCompletedTaskk([...completedTaskk,task])
                        setTaskStatus( prev => prev.filter(item => item.id !== task.id)) 
                        removeTask(task)
                        toast.success("Task Resolved")
                    }} className='bg-[#02A53B] text-white w-full py-2 rounded-xl hover:bg-green-700'>Complete</button>

                </div>
            </div>
        </div>
    );
};

export default StatusCard;