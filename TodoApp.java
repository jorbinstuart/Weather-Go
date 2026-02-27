import java.util.List;
public class TodoApp {
        public static void main(String[] args) {
        TaskStore store = new TaskStore();
        try {
            Task t1 = new WorkTask(1, "Finish report", "20-02-2026");
            Task t2 = new PersonalTask(2, "Buy groceries", "T Nagar");
            store.add(t1);
            store.add(t2);
            List<Task> list = store.getAll();
            for (Task t : list) {
                t.displayDetails();
                System.out.println(t.getSummary());
                System.out.println("----------------");
            }
            t1.markComplete();
            System.out.println("After marking first task complete:");
            System.out.println(t1.getSummary());
            Task t3 = new WorkTask(3, "", "25-02-2026");
            store.add(t3);
        } catch (BadTaskException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
