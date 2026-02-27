public class PersonalTask extends Task {
    private String location;
    public PersonalTask(int id, String title, String location) {
        super(id, title);
        this.location = location;
    }
    public String getLocation() {
        return location;
    }
    @Override
    public void displayDetails() {
        super.displayDetails();
        System.out.println("Location: " + location);
    }
    @Override
    public String getSummary() {
        return super.getSummary() + " | At: " + location;
    }
}
