import React from "react";
import CustomerTickects from "../CustomerTickets/CustomerTickects";
import TaskStatus from "../taskStatus/TaskStatus";
import TaskResolved from "../taskResolved/TaskResolved";

const CardContainer = ({
  taskData,
  setProgress,
  progress,
  setTaskStatus,
  taskStatus,
  setTaskData,
  resolved,
  setResolved,
  setCompletedTaskk,
  completedTaskk,
  removeTask
}) => {
  // console.log(taskData);
  return (
    <div className="flex flex-col p-2 md:flex-row gap-5 mt-20 max-w-[1400px] mx-auto">
      <div className="">
        <h3 className="font-semibold text-[24px]">Customer Tickets</h3>
        <div className="grid grid-cols-1   md:grid-cols-2 gap-4 mt-5">
          {taskData?.map((task) => (
            <CustomerTickects
              progress={progress}
              setProgress={setProgress}
              key={task.id}
              task={task}
              taskStatus={taskStatus}
              setTaskStatus={setTaskStatus}
              setTaskData
            ></CustomerTickects>
          ))}
        </div>
      </div>
      <div className="">
        <TaskStatus
          taskStatus={taskStatus}
          setTaskStatus={setTaskStatus}
          progress={progress}
          setProgress={setProgress}
          setResolved={setResolved}
          resolved={resolved}
          setCompletedTaskk={setCompletedTaskk}
          completedTaskk={completedTaskk}
          removeTask={removeTask}
        ></TaskStatus>
        <TaskResolved completedTaskk={completedTaskk}></TaskResolved>
      </div>
    </div>
  );
};

export default CardContainer;
