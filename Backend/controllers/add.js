const fs = require("fs").promises;
const path = require("path");


const addRepo = async (filePath)=>{
    const repoPath = path.resolve(process.cwd(), ".storageRepo")
    const stagingPath = path.join(repoPath, "staging");


    try {
        await fs.mkdir(stagingPath, {recursive:true});
        const fileName = path.basename(filePath);
        await fs.copyFile(fileName, path.join(stagingPath, fileName));
        console.log(`file named ${fileName} added to staging area`);
        
    } catch (error) {
        console.error("got an error in add file", error)
    }
};

module.exports = {addRepo};