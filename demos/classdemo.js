class Student {
    constructor(name, dept) 
    {
        this.name = name;
        this.dept = dept;
    }
    dispaly()
    {
        console.log(Student: ${this.name}, Department: ${this.dept});
    }
}
const student1 = new Student("Srini","EIE");
student1.dispaly();
const student2 = new Student("AShif","EIE");
student2.dispaly();