import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { TaskCard } from '@/components/task-card';
import { Task } from '@/types';

const mockTask: Task = {
  id: 'task-1',
  title: 'Test Task',
  description: 'Test Description',
  status: 'TODO',
  priority: 'HIGH',
  dueDate: new Date(Date.now() + 86400000).toISOString(),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  userId: 'user-1',
  tags: [
    { id: 'tag-1', name: 'urgent', userId: 'user-1', createdAt: new Date().toISOString() },
    { id: 'tag-2', name: 'bug', userId: 'user-1', createdAt: new Date().toISOString() },
  ],
};

const mockTaskPastDue: Task = {
  ...mockTask,
  dueDate: new Date(Date.now() - 86400000).toISOString(),
};

describe('TaskCard Component', () => {
  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    mockOnEdit.mockClear();
    mockOnDelete.mockClear();
  });

  it('renders task title', () => {
    render(
      <TaskCard task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    expect(screen.getByText('Test Task')).toBeInTheDocument();
  });

  it('renders task description', () => {
    render(
      <TaskCard task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  it('renders priority badge with correct label', () => {
    render(
      <TaskCard task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    expect(screen.getByText('Alta')).toBeInTheDocument();
  });

  it('renders all tags', () => {
    render(
      <TaskCard task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    expect(screen.getByText('urgent')).toBeInTheDocument();
    expect(screen.getByText('bug')).toBeInTheDocument();
  });

  it('renders due date when present', () => {
    render(
      <TaskCard task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    // Check if the date is rendered (formatted)
    expect(screen.getByText(/\d{1,2}\/\d{1,2}\/\d{4}/)).toBeInTheDocument();
  });

  it('calls onEdit when edit button is clicked', async () => {
    render(
      <TaskCard task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    // Find edit button (appears on hover, we need to find it in DOM)
    const buttons = screen.getAllByRole('button');
    const editButton = buttons[0];

    fireEvent.click(editButton);

    expect(mockOnEdit).toHaveBeenCalledWith(mockTask);
  });

  it('calls onDelete when delete button is clicked', async () => {
    render(
      <TaskCard task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    const buttons = screen.getAllByRole('button');
    const deleteButton = buttons[1];

    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith('task-1');
  });

  it('renders clock icon for past due dates', () => {
    const { container } = render(
      <TaskCard task={mockTaskPastDue} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    // Check if Clock icon is rendered (lucide-react renders SVG)
    const clocks = container.querySelectorAll('svg');
    expect(clocks.length).toBeGreaterThan(0);
  });

  it('does not render description when not present', () => {
    const taskWithoutDescription: Task = {
      ...mockTask,
      description: undefined as unknown as string,
    };

    render(
      <TaskCard
        task={taskWithoutDescription}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.queryByText('Test Description')).not.toBeInTheDocument();
  });

  it('does not render due date when not present', () => {
    const taskWithoutDueDate: Task = {
      ...mockTask,
      dueDate: undefined as unknown as string,
    };

    render(
      <TaskCard
        task={taskWithoutDueDate}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );

    // Calendar icon shouldn't be rendered
    expect(screen.queryByText(/\d{1,2}\/\d{1,2}\/\d{4}/)).not.toBeInTheDocument();
  });
});
