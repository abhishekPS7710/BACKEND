// import mongoose
import mongoose from "mongoose";


// schema creation
var empSchema = mongoose.Schema({
  ename: String,
  eage: Number,
  esalary: Number
});




var empModel = mongoose.model("employee",empSchema)


export default empModel
