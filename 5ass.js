class Person {

    #email;
    #id;

    constructor(name, email, id){

        this.name = name;
        this.email = email;
        this.id = id;

    }

    get email(){

        return this.#email;

    }

    set email(value){

        if(value.includes("@")){

            this.#email = value;

        }
        else{

            console.log("Invalid Email");

        }

    }

    get id(){

        return this.#id;

    }

    set id(value){

        if(value > 0){

            this.#id = value;

        }
        else{

            console.log("Invalid ID");

        }

    }

    describeRole(){

        console.log("I am a school member");

    }

}


class Principal extends Person {

    constructor(name,email,id){

        super(name,email,id);

        this.members = [];

    }

    addMember(member){

        this.members.push(member);

        console.log(member.name + " added successfully");

    }

    removeMember(name){

        this.members = this.members.filter(function(member){

            return member.name !== name;

        });

        console.log(name + " removed");

    }

    listMembers(){

        console.log("School Members:");

        for(let member of this.members){

            console.log(member.name);

        }

    }

    describeRole(){

        console.log(this.name + " is the Principal");

    }

}



class Teacher extends Person {

    constructor(name,email,id,subject){

        super(name,email,id);

        this.subject = subject;
        this.grades = [];

    }

    gradeStudent(studentName,grade){

        this.grades.push({

            studentName: studentName,
            grade: grade

        });

    }

    listGrades(){

        console.log("Student Grades:");

        for(let student of this.grades){

            console.log(
                student.studentName +
                ": " +
                student.grade
            );

        }

    }

    describeRole(){

        console.log(
            this.name +
            " is a Teacher teaching " +
            this.subject
        );

    }

}



class Student extends Person {

    constructor(name,email,id){

        super(name,email,id);

        this.subjects = [];

    }

    enrollSubject(subject){

        this.subjects.push(subject);

        console.log(
            this.name +
            " enrolled in " +
            subject
        );

    }

    viewSubjects(){

        console.log(
            this.name +
            "'s Subjects:"
        );

        for(let subject of this.subjects){

            console.log(subject);

        }

    }

    describeRole(){

        console.log(
            this.name +
            " is a Student"
        );

    }

}



let principal = new Principal(
    "Ahmed",
    "ahmed@gmail.com",
    1
);


let teacher = new Teacher(
    "Sara",
    "sara@gmail.com",
    2,
    "Math"
);


let student = new Student(
    "Mina",
    "mina@gmail.com",
    3
);


principal.addMember(teacher);

principal.addMember(student);

principal.listMembers();


teacher.gradeStudent(
    "Mina",
    "A"
);

teacher.listGrades();


student.enrollSubject("JavaScript");

student.enrollSubject("Database");

student.viewSubjects();


let schoolMembers = [
    principal,
    teacher,
    student
];


for(let member of schoolMembers){

    member.describeRole();

}