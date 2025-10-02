import React from "react";
import StatusCard from "../statusCard/StatusCard";

const TaskStatus = ({
  taskStatus,
  setProgress,
  progress,
  setResolved,
  resolved,
  setCompletedTaskk,
  completedTaskk,
  removeTask,
  setTaskStatus
}) => {
  return (
    <div className=" border-2 border-gray-300 p-2 rounded-2xl">
      <h2 className="font-semibold text-[24px]">Task Status</h2>
      {taskStatus.map((task) => (
        <StatusCard
          key={task.id}
          task={task}
          progress={progress}
          setProgress={setProgress}
          setResolved={setResolved}
          resolved={resolved}
          setCompletedTaskk={setCompletedTaskk}
          completedTaskk={completedTaskk}
          removeTask={removeTask}
          taskStatus={taskStatus}
          setTaskStatus={setTaskStatus}
        ></StatusCard>
      ))}
    </div>
  );
};

export default TaskStatus;
