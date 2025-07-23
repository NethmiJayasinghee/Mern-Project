import Student from "../models/student.js"


export  function getStudents(req,res){
            Student.find().then(
                (students)=>{
                    res.json(Student)
                }
            ).catch(
                ()=>{
                    res.json({
                        message:"Failed to fetch student"
                    })
                }
            )
        }


export function postStudents(req ,res){
            console.log(req.body)
            const student= new Student(
                {
                    name:req.body.name,
                    age:req.body.age,
                    email:req.body.email
                }
            )
            student.save().then(
                () => {
                  res.json(
                    {
                    message: "Saved successfully"
                    }
                )
                }
            ).catch(
                ()=>{
                    console.log("Failed to successfull")
                }
            )
            res.json(
                {
                    message : "This is a post request"
                }
            )
            console.log("This is a post request")
        }      