// array and methods , pop , push , length
// info
const listofStudent = ["Nazi", "Tabasom", "Fatima", "Nargis", "Gull"]
// slice
 const newStudent = listofStudent.slice(1,2);
 const telanedStudent = listofStudent.slice(2,4);
  const student = listofStudent.find(student =>{
    return student ==="Nazi"
 })
 const name = "Fatima";
 const result = name.includes("a")
const results = listofStudent.find((st)=>{
   return st.includes("a");
 })
//  filter
listofStudent.filter((item)=>{
    return item.includes("a");
})
const response = listofStudent.filter((item)=>{
    return item.includes("va");
})
const numbers = [1,2,3,4,5,6,7,8,9];
numbers.filter((item)=>{
    return item%2 ==0;
})