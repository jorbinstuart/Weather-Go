public class Task implements Actionable {
    private int id;
    private String title;
    private boolean completed;
    public Task(int id, String title) {
        this.id = id;
        this.title = title;
        this.completed = false;
    }
    public int getId() {
        return id;
    }
    public String getTitle() {
        return title;
    }
    public boolean isCompleted() {
        return completed;
    }
    public void setTitle(String title) {
        this.title = title;
    }
    @Override
    public void markComplete() {
        completed = true;
    }
    @Override
    public String getSummary() {
        return title + " (Done: " + completed + ")";
    }
    @Override
    public void displayDetails() {
        System.out.println("Task ID: " + id);
        System.out.println("Title: " + title);
        System.out.println("Completed: " + completed);
    }
}
