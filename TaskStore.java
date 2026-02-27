import java.util.ArrayList;
import java.util.List;
public class TaskStore {
    private List<Task> tasks = new ArrayList<>();
    public void add(Task t) throws BadTaskException {
        if (t.getTitle() == null || t.getTitle().trim().equals("")) {
            throw new BadTaskException("Task title cannot be empty");
        }
        tasks.add(t);
    }
    public List<Task> getAll() {
        return tasks;
    }
}
