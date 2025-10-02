import React from 'react';
import iconCalender from '../../../assets/icons8-calendar-30.png'
import { toast } from 'react-toastify';

const CustomerTickects = ({task, setProgress, progress, setTaskStatus, taskStatus}) => {
    return (
        <div className='w-[400px] md:w-[450px] p-3 bg-white rounded-lg space-y-1' onClick={()=>{
            if(!taskStatus.find(t=>t.id===task.id)){
                setProgress(progress+1)
                task.status = "In-Progress"
                toast.success("In-Progress!!")
                setTaskStatus([...taskStatus, task])
            } else {
                toast.info("Task already In-Progress")
            }
        }}>
            <div className="flex justify-between">
                <h3 className="font-medium text-[1rem]">{task.title}</h3>
                <div className={`flex items-center gap-1 px-3 rounded-4xl ${
                    task.status === "In-Progress" ? "bg-yellow-200" : "bg-[#B9F8CF]"
                }`}>
                    <div className={`w-2 h-2 rounded-full ${
                        task.status === "In-Progress" ? "bg-yellow-500" : "bg-green-500"
                    }`}></div>
                    <p>{task.status}</p>
                </div>
            </div>
            <p className="text-[#627382] text-[16px]">{task.description}</p>
            <div className="flex justify-between">
                <div className="flex gap-2">
                    <p className="text-[#627382] text-[16px]">#{task.id}</p>
                    <p className={`${
                        task.priority === "HIGH PRIORITY" 
                        ? "text-red-500" 
                        : task.priority === "MEDIUM PRIORITY" 
                        ? "text-yellow-500" 
                        : "text-green-500"
                    }`}>{task.priority}</p>
                </div>
                <div className="flex gap-2">
                    <p className="text-[#627382] text-[16px]">{task.customer}</p>
                    <div className="flex items-center text-[#627382] text-[16px]">
                        <img src={iconCalender} alt="" className="h-[20px]" />
                        <p>{task.date}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerTickects;
