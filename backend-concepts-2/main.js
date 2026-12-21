// Fs Module 
// const fs = require('fs') // importing the file system module


// // Create/write file 
// fs.writeFile('Example.txt', "Text to be Inserted", (err) => {
//     if (err) {
//         console.log(err);
//         return
//     }
//     console.log("Data Added to the file!");
// })

// console.log("This is the text after the writeFile function");

// try {
//     fs.writeFileSync('extract.txt', "Hello world!")
//     console.log("Text Added to file");
// }
// catch(error)
// {
//     console.log("Error is: ", error.message);
// }

// Read File 
// fs.readFile('Example.txt', 'utf-8', (err, data) => {
//     if (err) {
//         console.log(err);
//         return
//     }
//     console.log("Data present in the file is: ", data);
// })

// // ReadFileSync
// try {
//     const fileData = fs.readFileSync('Example.txt', 'utf-8')
//     console.log("The data present in the file is: ");
//     console.log(fileData);
// }
// catch(error)
// {
//     console.log(error);
// }

// // Append 
// fs.appendFile('example.txt', "\n Appended Data", (err) => {
//     if(err)
//     {
//         console.log(err);
//         return;
//     }
//     console.log("Data Appended to the given file.");
// })

// try
// {
//     fs.appendFileSync('app.txt', "Data to be inserted")
//     console.log("Data Appended");
// }
// catch(error)
// {
//     console.log(error);
// }

// // Rename
// fs.rename('app.txt', 'application.txt', (err) => {
//     if(err)
//     {
//         console.log(err);
//         return
//     }
//     console.log("File Renamed!");
// })

// // RenameSync 
// try
// {
//     fs.renameSync('extract.txt', 'fetch.txt');
//     console.log("File Renamed!");
// }
// catch(err)
// {
//     console.log(err);
// }

// Delete 
// fs.unlink('application.txt', (err) => {
//     if(err)
//     {
//         console.log(err);
//         return
//     }
//     console.log("File deleted!")
// })

// Move a file
// fs.renameSync('ExampleOne.txt', 'ExampleTwo.txt');
// console.log("File Renamed!");

// fs.renameSync('ExampleTwo.txt', './newFolder/ExampleTwo.txt');

// Dealing with Directories 
// fs.mkdir("yourFolder", (err)=> {
//     if(err)
//     {
//         console.log(err);
//         return;
//     }
//     console.log("Folder Created!");
// })

// readdir()
// fs.readdir('newFolder', (error, files) => {
//     if(error)
//     {
//         console.log(error)
//         return
//     }
//     console.log(files);
// })

// if(fs.existsSync('newFolder'))
// {
//     console.log("Folder is present");
// }
// else
// {
//     console.log("Folder is not present");
// }

// fs.access('newFolder', fs.constants.F_OK, (err) => {
//     if(err)
//     {
//         console.log(err);
//         return;
//     }
//     console.log("Folder is present !")
// })


// Moving the Directories
// fs.renameSync('./newFolder', './yourFolder/newFolder');

// fs.renameSync('./yourFolder/newFolder', './newFolder');

// fs.rmdir('yourFolder', (error) => {
//     if(error)
//     {
//         console.log(error);
//         return
//     }
//     console.log("Folder Deleted!")
// })


// Path Module 
// const path = require('path')

// const filePath = path.join('folder', 'data', 'file.txt');
// console.log(filePath);

// const filePath = path.resolve('fetch.txt');
// console.log(filePath);

// const filePath = "/users/project/data.txt";
// console.log(path.basename(filePath));

// console.log(path.basename(__filename));
// Absolute path
// console.log(__filename);

// console.log(__dirname);
// const directoryPath = "/users/project/data.txt";
// console.log(path.dirname(directoryPath));

// // extname()
// const filePath = "Photo.jpg"
// console.log(path.extname(filePath));

// Parse()
// const result = path.parse("/users/project/data.txt")
// console.log(result);

// format()
// const result = path.format(
//     {
//         dir: "/users/project/data.txt",
//         name: "data",
//         ext: ".txt"
//     });
// console.log(result);

// // relative()
// const result = path.relative("/users/project", "/users/project/images");
// console.log(result);

// Dynamic
// const pathValue = (__filename);
// console.log(pathValue);
// const result = path.extname(pathValue);
// console.log(result);


// // Join()
// const directoryName = (__dirname);
// console.log(directoryName);
// const result = path.join(directoryName, "data", "exp.txt");
// console.log(result);


// HTTP Server 
const http = require('http')
const server = http.createServer((req,res) => {
    // console.log(req);
    console.log(res);
    res.end("Hello from Node.js!");
});

server.listen(3000, ()=> {
    console.log("Server is running at port 3000");
});
