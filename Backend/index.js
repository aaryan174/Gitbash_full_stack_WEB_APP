const  yargs  = require("yargs");
const {hideBin} = require('yargs/helpers');
const { initRepo } = require("./controllers/init");
const { addRepo } = require("./controllers/add");
const { commitRepo } = require("./controllers/commit");
const { pullRepo } = require("./controllers/pull");
const { revertRepo } = require("./controllers/revert");
const { pushRepo } = require("./controllers/push");


yargs(hideBin(process.argv)).command(
    "init",
    "Initialize the new gitbash repository",
    {},
    initRepo
)
.command(
    "add <file>",
    "Added the file to the repository",
    (yargs) => {
        yargs.positional("file", {
            describe: "File to add to the staging area",
             type:"string"
            })},
     (argv) => {
        addRepo(argv.file);
     }
    )
.command(
    "commit",
    "commit added succesfully",
    (yargs)=>{yargs.positional("message",{describe:"commit message", type:"string"})},
    (argv) => {
        commitRepo(argv.message);
     }
)
.command("push",
     "push commit from s3",
     {},
     pushRepo
    )
.command(
    "pull",
    "pull commit from s3",
    {},
     pullRepo
    )
.command(
    "revert <commitID>",
    "revert to a specific commit",
    (yargs)=>{yargs.positional("commitID", {describe:"CommitID to revert to", type:"string"})},
    revertRepo   
)
.demandCommand(1, "you need at least one command")
.help().argv;