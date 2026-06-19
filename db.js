// 1.install mongoose => npm i mongoose
  // import mongoose
  import mongoose from "mongoose";
  // mongoose.connect("url").then(()=>{}).catch(()=>{})
  mongoose
    .connect(
      "mongodb://text:text@ac-aptlshl-shard-00-00.lzgkxmn.mongodb.net:27017,ac-aptlshl-shard-00-01.lzgkxmn.mongodb.net:27017,ac-aptlshl-shard-00-02.lzgkxmn.mongodb.net:27017/?ssl=true&replicaSet=atlas-t6qvq7-shard-0&authSource=admin&appName=Cluster0",
    )
    .then(() => {
      console.log("Db connected");
    })
    .catch((err) => {
      console.log(err);
    });
