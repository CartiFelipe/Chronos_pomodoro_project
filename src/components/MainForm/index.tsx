import { StopCircleIcon } from "lucide-react";
import { useRef } from "react";
import type { TaskModel } from "../../models/TaskModel";
import { DefaultButton } from "../DefaultButton";
import { DefaultInput } from "../DefaultInput";
import styles from "./index.module.css";

export function MainForm() {
  const taskNameInput = useRef<HTMLInputElement>(null);

  function handleInterruptTask(event: React.MouseEvent) {
    event.preventDefault();

    alert("Tarefa interrompida");
  }

  function handleCreateNewTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (taskNameInput.current === null || taskNameInput.current.value === null) {
      alert("Digite o nome da tarefa");
      return;
    }

    const taskName = taskNameInput.current.value.trim();

    const mockTask: TaskModel = {
      id: Date.now().toString(),
      name: taskName,
      startDate: Date.now(),
      completeDate: null,
      interruptDate: null,
      duration: 0.5, // 25 minutos em milissegundos
      type: "longBreakTime",
    };

    alert("Nova tarefa criada");
    console.log("Nova tarefa criada:", mockTask);
  }

  return (
    <form className={styles.form} onSubmit={handleCreateNewTask}>
      <div className={styles.formRow}>
        <DefaultInput
          labelText="task"
          id="meuInput"
          type="text"
          placeholder="Digite algo"
          ref={taskNameInput}
        />
      </div>

      <div className={styles.formRow}>
        <DefaultButton
          aria-label="Interromper tarefa atual"
          title="Interromper tarefa atual"
          type="button"
          color="red"
          icon={<StopCircleIcon />}
          onClick={handleInterruptTask}
          key="botao_button"
        />
      </div>
    </form>
  );
}
