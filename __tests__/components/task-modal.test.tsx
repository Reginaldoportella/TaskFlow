import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { TaskModal } from "@/components/task-modal";
import { useApi } from "@/hooks/use-api";
import { Task } from "@/types";

jest.mock("@/hooks/use-api");

const mockTask: Task = {
  id: "task-1",
  title: "Test Task",
  description: "Test Description",
  status: "TODO",
  priority: "HIGH",
  dueDate: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  userId: "user-1",
  tags: [{ id: "tag-1", name: "urgent", userId: "user-1", createdAt: new Date().toISOString() }],
};

describe("TaskModal Component", () => {
  const mockOnClose = jest.fn();
  const mockOnSuccess = jest.fn();
  const mockApiPost = jest.fn();
  const mockApiPatch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useApi as jest.Mock).mockReturnValue({
      post: mockApiPost,
      patch: mockApiPatch,
    });
  });

  it('renders "Nova Tarefa" title when creating', () => {
    render(
      <TaskModal task={null} onClose={mockOnClose} onSuccess={mockOnSuccess} />
    );

    expect(screen.getByText("Nova Tarefa")).toBeInTheDocument();
  });

  it('renders "Editar Tarefa" title when editing', () => {
    render(
      <TaskModal
        task={mockTask}
        onClose={mockOnClose}
        onSuccess={mockOnSuccess}
      />
    );

    expect(screen.getByText("Editar Tarefa")).toBeInTheDocument();
  });
});
