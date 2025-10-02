import React from 'react';

const ResolvedCard = ({task}) => {
    console.log(task)
    return (
        <div>
            
            <div className="md:w-[400px] p-3 bg-[#E0E7FF] rounded-lg space-y-3 mt-3">
                    <p className="font-bold text-[18px]">{task.title}</p>
                    
                </div>
        </div>
    );
};

export default ResolvedCard;