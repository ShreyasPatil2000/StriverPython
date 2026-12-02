class Solution {
    studentGrade(marks: number): void {
        if(marks > 100 || marks < 0)
            console.log("Invalid Grade");
        else if(marks >= 90)
            console.log("Grade A");
        else if(marks < 90 && marks >= 70)
            console.log("Grade B")
        else if(marks < 70 && marks >= 50)
            console.log("Grade C");
        else if(marks < 50 && marks >= 35)
            console.log("Grade D");
        else if(typeof marks!== "number"){
            console.log("Invalid input");
        }
        else {
            console.log("Fail"); 
        }
    }
}

const ob = new Solution();
ob.studentGrade(56);

export {}