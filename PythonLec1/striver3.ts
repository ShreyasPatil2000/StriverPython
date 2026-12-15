class Solution {
    studentGrade(marks: number): string {
        if(marks > 100 || marks < 0)
            return "Invalid Grade";
        else if(marks >= 90)
            return "Grade A";
        else if(marks < 90 && marks >= 70)
            return "Grade B";
        else if(marks < 70 && marks >= 50)
            return "Grade C";
        else if(marks < 50 && marks >= 35)
            return "Grade D";
        else if(typeof marks!== "number")
            return "Invalid input";
        else 
            return "Fail"; 
    }
}

const ob = new Solution();
console.log(ob.studentGrade(56));

export {}