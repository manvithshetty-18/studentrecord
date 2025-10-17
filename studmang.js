const studentForm = document.getElementById('studrecord');
const studentList=document.getElementById('studentList');
const errorDiv = document.getElementById('error');

const students=[];

studentForm.addEventListener('submit',function(event){
    event.preventDefault();
    const studentId = document.getElementById('stdid').value;
    const studentName = document.getElementById('stdname').value;
    const studentAge = document.getElementById('stdage').value;

try{
    addStudent(studentId,studentName,studentAge);
    displayStudents();
    errorDiv.textContent = '';
} catch(error){
    errorDiv.textContent= error.message;
}
studentForm.reset();Document
});

function addStudent(studentId,studentName,studentAge){
    if(!studentId || !studentName || !studentAge){
        throw new Error('All fields are required');
    }

    if (isNaN(studentAge)||studentAge <= 0){
        throw new Error('Age must be positive number');
    }

    const studentexists = students.some(studentobject =>
        studentobject.studentId===studentId);

    if(studentexists){
        throw new Error('student ID aleady exixts');
    }

    const studentobject={
        studentId,
        studentName,
        studentAge: parseInt(studentAge,10),
    }
        students.push(studentobject);

}
    function displayStudents(){

        studentList.innerHTML='';

        students.forEach(studentobject=>{
            const li = document.createElement('li');
            li.textContent=`ID: ${studentobject.studentId},
            Name: ${studentobject.studentName},
            Age: ${studentobject.studentAge}`;
            studentList.appendChild(li);
        } );

        
    }
