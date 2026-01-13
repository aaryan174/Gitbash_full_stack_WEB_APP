const  yargs  = require("yargs");
const {hidebin} = require('yargs/helpers');
const { initRepo } = require("./controllers/init");
const { addRepo } = require("./controllers/add");
const { commitRepo } = require("./controllers/commit");
const { pullRepo } = require("./controllers/pull");


yargs(hidebin(process.argv)).command(
    "init",
    "Initialize the new gitbash repository",
    {},
    initRepo
)
.command(
    "add <file> ",
    "Added the file to the repository",
    ()=>{yargs.positional("file")},
     addRepo
    )
.command(
    "commit",
    "commit added succesfully",
    {},
    commitRepo
)
.command(
    "pull",
    "pull request send succesfully",
    {},
    pullRepo
    
)
.demandCommand(1, "you need at least one command")
.help().argv;