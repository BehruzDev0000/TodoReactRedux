import { useState } from "react";
import { useDispatch } from "react-redux";
import type { TodoType } from "../@types/TodoType";
import { DeleteIcon, EditIcon } from "../assets/icons";
import { deleteTodo, toggleTodo, updateTodo } from "../store/TodoSlice";
import Button from "./Button";
import DeleteModal from "./modal/DeleteModal";
import EditModal from "./modal/EditModal";
import Modal from "./modal/Modal";

const TodoItem = ({ todo }: { todo: TodoType }) => {
  const dispatch = useDispatch();

  const [showModal, setShowModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  const deleteTodoHandler = () => {
    dispatch(deleteTodo(todo.id));
    setShowModal(false);
  };

  const updateTodoHandler = (data: TodoType) => {
    dispatch(updateTodo(data));
    setShowUpdateModal(false);
  };

  const toggleTodoHandler = () => {
    dispatch(toggleTodo(todo.id));
  };

  return (
    <div className="w-full flex items-center justify-between rounded-md bg-slate-200 px-4 py-2 ring-2 ring-slate-300/70">
      <div className="flex items-center gap-2">
        <input
          checked={todo.completed}
          type="checkbox"
          onChange={toggleTodoHandler}
          className="w-4 h-4 accent-blue-600 rounded-md cursor-pointer"
        />
        <h3 className="text-white text-[20px] font-medium">{todo.title}</h3>
      </div>

      <div className="flex gap-3">
        <Button
          extraStyle="bg-slate-300 shadow-md !rounded-md !px-5 !py-2 ring-2 ring-white/30 hover:text-white hover:bg-slate-400 cursor-pointer"
          onClick={() => setShowUpdateModal(true)}
        >
          <EditIcon />
        </Button>

        <Button
          extraStyle="bg-red-400 shadow-md !rounded-md !px-5 !py-2 ring-2 ring-red-500/30 hover:text-white hover:bg-red-500 cursor-pointer"
          onClick={() => setShowModal(true)}
        >
          <DeleteIcon />
        </Button>
      </div>

      <Modal showModal={showModal} setShowModal={setShowModal}>
        <DeleteModal
          onCancel={() => setShowModal(false)}
          onConfirm={deleteTodoHandler}
        />
      </Modal>

      <Modal showModal={showUpdateModal} setShowModal={setShowUpdateModal}>
        <EditModal
          todo={todo}
          onCancel={() => setShowUpdateModal(false)}
          onConfirm={updateTodoHandler}
        />
      </Modal>
    </div>
  );
};

export default TodoItem;
