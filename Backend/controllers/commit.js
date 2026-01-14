const fs = require("fs").promises;
const path = require("path");
const {v4: uuidv4} = require("uuid");

const commitRepo = async (message)=>{
    const repoPath = path.resolve(process.cwd(), ".storageRepo");
    const stagingPath = path.join(repoPath, "staging");
    const commitPath = path.join(repoPath, "commits");

    try {
        const commitId = uuidv4(); //generate unique id uuid is a npm package for unique ids
        const commitDir = path.join(commitPath, commitId); // id ke basis pe folder banega 
        await fs.mkdir(commitDir, {recursive:true}); 

        const files = await fs.readdir(stagingPath); 
        for(const file of files){
            await fs.copyFile(
                path.join(stagingPath, file),
                path.join(commitDir, file)
            );

            await fs.writeFile(
                path.join(commitDir, "commit.json"),
                JSON.stringify({message, date:new Date().toISOString() })
            );
            
            console.log(`commit id ${commitId} creared with message ${message}`); 
        }

    } catch (error) {
        console.error("error in commits", error)
    }
}


module.exports = {commitRepo};