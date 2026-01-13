const fs = require('fs').promises;
const { log } = require('console');
const path = require('path');

const initRepo =async ()=>{
   const repoPath = path.resolve(process.cwd(), ".storageRepo");
   const commitPath = path.join(repoPath, "commits");

   try {
    await fs.mkdir(repoPath, {recursive: true}); // for to create directory to store repo
    await fs.mkdir(commitPath, {recursive: true}); //for commit and inside repo folder 
    await fs.writeFile(
        path.join(repoPath, "config.json"),
        JSON.stringify({bucket: "s3 bucket"})    
    )

    console.log("repository Initialized");
    
   } catch (error) {
        console.error("error in Initialize repo", error);
   }
    
}


module.exports = {initRepo};