import React from 'react';
import ResolvedCard from '../resolvedCard/ResolvedCard';

const TaskResolved = ({completedTaskk}) => {
    return (
        <div className='border-2 border-gray-300 p-2 rounded-2xl mt-5'>
            <h2 className="font-semibold text-[24px] ">Resolved Task</h2>
            {

            completedTaskk.map ((task, index) => <ResolvedCard key={index} task={task}></ResolvedCard>)
            }
        </div>
    );
};

export default TaskResolved;