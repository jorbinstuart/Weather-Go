public class WorkTask extends Task {
    private String deadline;
    public WorkTask(int id, String title, String deadline) {
        super(id, title);
        this.deadline = deadline;
    }
    public String getDeadline() {
        return deadline;
    }
    @Override
    public void displayDetails() {
        super.displayDetails();
        System.out.println("Deadline: " + deadline);
    }
    @Override
    public String getSummary() {
        return super.getSummary() + " | Due: " + deadline;
    }
}
