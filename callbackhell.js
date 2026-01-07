const studentinfo = () => {
    console.log("Student details are");
    setTimeout(() => {
        let rollno = [1, 2, 3, 4, 5];
        console.log(rollno);
        setTimeout((roll_no) => {
            const data = {
                sname: "Santhosh",
                qualification: "B.Tech"
            }
            console.log(`student name is ${data.sname}
                qualification is ${data.qualification} and roll number is ${roll_no}`);
    },2000, rollno[1]);
},2000);    
};
studentinfo();