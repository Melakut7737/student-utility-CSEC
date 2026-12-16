const students = [
  { name: "Hana", score: 90, track: "Frontend" },
  { name: "Dawit", score: 72, track: "Backend" },
  { name: "Sara", score: 85, track: "Frontend" },
  { name: "Samuel", score: 58, track: "Backend" }
];
//function calculateGrade(){}; traditional way of declaring function

   //function first to calculate grade of each students
const calculateGrade=(score)=>{
    if (score >= 90) {
    return "A";
    }
    else if(score >=80) {
    return "B";
    }
    else if(score>=70){
        return "C";
    }
    else{
        return "F";
    }
};
 //console.log(calculateGrade(90));


        //function 2nd to filter students by their score
const filterStudents = (students, minscore) => {
    return students.filter((student) => {
        return student.score >= minscore;
    });
};
//console.log(filterStudents(students,90));


        //function 3rd to calculate the averagescore of students.
const averageScore = (students) => {
    if (students.length === 0) {
        return 0;
    }

    const scores = students.map((student) => {
        return student.score;
    });

    const total = scores.reduce((sum, number) => {
        return sum + number;
    }, 0);

    const average = total / students.length;

    return Number(average.toFixed(2));
};
//console.log(averageScore(students));



           //function 4th to search the name of students with their firsts... letters
const searchByName = (students, query) => {
    return students.filter((student) => {
        return student.name.toLowerCase().includes(query.toLowerCase());
    });
};


/*
console.log(searchByName(students, "sa"));
console.log(searchByName(students, "HANA"));
console.log(searchByName(students, "da"));
*/


          //fuction 5th 
const getSummary = (students) => {
    if (students.length === 0) {
        return {
            total: 0,
            average: 0,
            highest: 0,
            lowest: 0,
            passRate: 0
        };
    }

    const scores = students.map((student) => student.score);

    const passedStudents = students.filter((student) => {
        return student.score >= 70;
    });

    const passRate = (passedStudents.length / students.length) * 100;

    return {
        total: students.length,
        average: averageScore(students),
        highest: Math.max(...scores),
        lowest: Math.min(...scores),
        passRate: passRate
    };
};
//console.log(getSummary(students));