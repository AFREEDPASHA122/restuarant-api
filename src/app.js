// const express = require("express");

// const app = express(); //express app inside node.js

// app.get("/example", (req, res) => {
//   res.json({ method: "get" });
// });

// app.post("/example", (req, res) => {
//   res.json({ method: "post" });
// });

// app.put("/example", (req, res) => {
//   res.json({ method: "put" });
// });

// app.delete("/example", (req, res) => {
//   res.json({ method: "delete" });
// });

// app.listen(3000, () => {
//   console.log("Server is running on http://localhost:3000");
// });







// const express = require("express");

// const app = express(); //express app inside node.js

// //middleware -> use()
// //middleware - route handler -get() put() post() delete()

// app.use(express.json()); //application level, built in middleware

// app.get("/register", (req, res) => {
//   res.send("Register here");
// });

// app.post("/register", (req, res) => {
//   const { name, email } = req.body; //json
//   res
//     .status(201)
//     .json({ message: "registered successfully!", 
//       name: name, email: email });
// });

// app.listen(3000, () => {
//   console.log("Server is running on http://localhost:3000");
// });






// // message append, get, post
// const express = require("express");

// const app = express();

// let messages = [];

// app.use(express.json());

// app.use((req,res,next) => {
//     const now = new Date().toLocaleTimeString();
//     console.log(`${now}: ${req.method}, URL: ${req.url}`);
//     next();
// });

// app.get("/", (req,res) => {
//     res.send("Welcome to Message LOgger App!");
// }); 

// app.get("/messages", (req,res) => {
//     res.json(messages);
// }); 

// app.post("/messages", (req,res) => {
//     const {user, text} = req.body;
//     if(!user || !text) {
//         res.status(400).json({ error: "User or Text cannot be empty" });
//     }
// const newMessage = {
//     id: messages.length + 1,
//     user: user,
//     text: text,
//     time: new Date().toLocaleTimeString,
// };

// messages.push(newMessage);
// res.status(201).json({ message: "Message added successfully", newMessages });
// }); 

// app,listen(3000, () => {
    // console.log("Server is running at http://localhost:3000");
// });








// const express = require("express");

// const app = express();





// app.use(express.json());

// app.use((req,res,next) => {
//     console.log("Middleware Executed");
//     req.customData = "Middleware was here";

//     next();
// });

// app.get("/", (req,res) => {
//     req.customData = "This is / route";
//     res.send(`Response from Middleware ${req.customData}`);
// });

// app.get("/home", (req,res) => {
//     res.send(`Response from Middleware ${req.customData}`);
// });


// app.use((req,res,next) => {
//     res.status(404).send("The page you are looking for does not exist!");
// });

// app.listen(3000, () => {
//     console.log("Server is running at http://localhost:3000");
// });






// const express = require("express");

// const app = express();



// app.use((req,res,next) => {
//     console.log("First Middleware");
// next();
// })

// app.use((req,res,next) => {
//     console.log("Second Middleware");
// });

// app.get('/',(req,res) => {
//     res.send("Route Handler");
// });

// app.listen(3000, () => {
//     console.log("Server is running at http://localhost:3000");
// });








// const express = require("express");

// const app = express();




//  app.use((req,res,next) => {
//     console.log("First Middleware");
// next();
//  });

//   app.use((req,res,next) => {
//     console.log("Second Middleware");
// next();
//   });

//   app.get("/", (req,res) => {
//     res.send("Welcome to Home Page!");
// });
  
//   app.use((req,res,next) => {
//     console.log("Moing to First Error Middleware");
//     console.error = "Hello";
//     next(err);
//  });

//  app.use((err,req,res,next) => {
//     console.log("First Error Middleware");
//     res.status(500).send ("Some internal error occured!");
//  });

//  app.listen(3000, () => {
//     console.log("Server is running at http://localhost:3000");
// });





// const express = require("express");
// const morgan = require("morgan");

// const app = express();

// //basic logging
// app.use((req, res, next) => {
//   console.log(`${new Date().toLocaleTimeString} - ${req.method},${req.url}`);
//   next();
// });

// app.get("/", (req, res) => {
//   res.send("Welcome to Home Page!");
// });

// app.post("/", (req, res) => {
//   res.status(201).send("Welcome to Home Page!");
// });

// app.get("/about", (req, res) => {
//   res.send("Welcome to About Page!");
// });

// app.use((req, res, next) => {
//   res.status(404).send("404 Page not Found");   
// });

// app.listen(3000, () => {
//   console.log("Server is running at http://localhost:3000");
// });










// const express = require("express");

// const app = express();

// //basic logging
// app.use((req, res, next) => {
//   console.log(`${new Date().toLocaleTimeString} - ${req.method},${req.url}`);
//   next();
// });

// app.get("/get", (req, res) => {
//   res.send("get the name!");
//   next(); 
// });

// app.use("/post", (req, res) => {
//   res.send("post the name!");
//   next();
// });

// app.get("/feedback", (req, res) => {
//   res.send("excellent!");
//   next();
// });

// app.listen(3000, () => {
//   console.log("Server is running at http://localhost:3000");
// });












// const express = require("express");
// const morgan = require("morgan");

// const app = express();

// let messages = [];

// //built in middleware -parses
// app.use(express.json());

// //logging middleware
// app.use(morgan("dev"));

// //blocking middleware
// app.use((req, res, next) => {
//   try {
//     if (req.query.blocked == "true") {
//       const err = new Error("Access Denied");
//       err.status = 403;
//       throw err;
//     }
//     next();
//   } catch (err) {
//     next(err);
//   }
// });

// app.get("/", (req, res) => {
//   try {
//     res.json({ message: "Welcome to Message Logger App!" });
//   } catch (err) {
//     next(err);
//   }
// });

// app.get("/messages", (req, res) => {
//   try {
//     res.json(messages);
//   } catch (err) {
//     next(err);
//   }
// });

// app.post("/messages", (req, res, next) => {
//   try {
//     const { user, text } = req.body;
//     if (!user || !text) {
//       const err = new Error("Name and Text cannot be emtpty!");
//       err.status = 400;
//       throw err;
//     }
//     const newMessage = {
//       id: messages.length + 1,
//       user: user,
//       text: text,
//       time: new Date().toLocaleTimeString(),
//     };
//     messages.push(newMessage);
//     res.status(201).json({
//       success: true,
//       message: "Message added successfully",
//       newMessage,
//     });
//   } catch (err) {
//     next(err);
//   }
// });

// app.put("/messages/:id", (req, res, next) => {
//   try {
//     const id = parseInt(req.params.id);
//     const { user, text } = req.body;
//     if (!user || !text) {
//       const err = new Error("Name and Text cannot be emtpty!");
//       err.status = 400;
//       throw err;
//     }
//     const index = messages.findIndex((message) => message.id === id);

//     if (index != -1) {
//       messages[index] = {
//         id: id,
//         user: user,
//         text: text,
//       };
//       res
//         .status(200)
//         .json({ success: true, message: "Item updated successfully" });
//     } else {
//       const err = new Error("Message does not exist");
//       err.status = 404;
//       throw err;
//     }
//   } catch (err) {
//     next(err);
//   }
// });

// //404 handler
// app.use((req, res, next) => {
//   const err = new Error("Page Not Found");
//   err.status = 404;
//   next(err);
// });

// //central error handling
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(err.status || 500).json({
//     error: {
//       success: false,
//       message: err.message || "Internal Server Error",
//       status: err.status || 500,
//     },
//   });
// });

// module.exports = app;

// app.listen(3000, () => {
//   console.log("Server is running at http://localhost:3000");
// });








//TASK MANAGER API

// const express = require("express");
// const morgan = require("morgan");

// const app = express();

// let tasks = [];

// //built in middleware -parses
// app.use(express.json());

// //logging middleware
// app.use(morgan("dev"));

// app.get("/", (req, res) => {
//   try {
//     res.json({ message: "Welcome to Task Manager App!" });
//   } catch (err) {
//     next(err);
//   }
// });

// //get all tasks
// app.get("/tasks", (req, res, next) => {
//   try {
//     res.status(200).json({ success: true, tasks });
//   } catch (err) {
//     next(err);
//   }
// });

// //get one specific task
// app.get("/tasks/:id", (req, res, next) => {
//   try {
//     const id = parseInt(req.params.id);
//     const index = tasks.findIndex((task) => task.id === id);
//     if (index != -1) {
//       res.status(200).json({ success: true, task: tasks[index] });
//     } else {
//       const err = new Error("Task has not been created yet");
//       err.status = 404;
//       throw err;
//     }
//   } catch (err) {
//     next(err);
//   }
// });

// app.post("/tasks", (req, res, next) => {
//   try {
//     const { user, task, status } = req.body;
//     if (!user || !task) {
//       const err = new Error("Name and Task cannot be emtpty!");
//       err.status = 400;
//       throw err;
//     }
//     const newTask = {
//       id: tasks.length + 1,
//       user: user,
//       task: task,
//       status: status || "pending",
//       time: new Date().toLocaleTimeString(),
//     };
//     tasks.push(newTask);
//     res.status(201).json({
//       success: true,
//       message: "Task created successfully",
//       newTask,
//     });
//   } catch (err) {
//     next(err);
//   }
// });

// app.put("/tasks/:id", (req, res, next) => {
//   try {
//     const id = parseInt(req.params.id);
//     const { status } = req.body;
//     if (!status) {
//       const err = new Error("Status cannot be empty!");
//       err.status = 400;
//       throw err;
//     }
//     const index = tasks.findIndex((task) => task.id === id);

//     if (index != -1) {
//       tasks[index].status = status;
//       res
//         .status(201)
//         .json({ success: true, message: "Task updated!", task: tasks[index] });
//     } else {
//       const err = new Error("Task has not been created yet!");
//       err.status = 404;
//       throw err;
//     }
//   } catch (err) {
//     next(err);
//   }
// });

// app.delete("/tasks/:id", (req, res, next) => {
//   try {
//     const id = parseInt(req.params.id);
//     const index = tasks.findIndex((task) => task.id === id);
//     if (index != -1) {
//       const delTask = tasks.splice(index, 1);
//       res
//         .status(200)
//         .json({ success: true, message: "Task has been removed!", delTask });
//     } else { 
//       const err = new Error("Task has not been created yet!");
//       err.status = 404;
//       throw err;
//     }
//   } catch (err) {
//     next(err);
//   }
// });

//404 handler
// app.use((req, res, next) => {
//   const err = new Error("The page you are looking for does not exist!");
//   err.status = 404;
//   next(err);
// });

// //central error handling
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(err.status || 500).json({
//     error: {
//       success: false,
//       message: err.message || "Oops! Something went wrong!",
//       status: err.status || 500,
//     },
//   });
// });

// module.exports = app;










// const express = require("express");
// const morgan = require("morgan");

// const router = express.Router();

// let tasks = [];

// //get all tasks
// router
//   .route("/")
//   .get((req, res, next) => {
//     try {
//       res.status(200).json({ success: true, tasks });
//     } catch (err) {
//       next(err);
//     }
//   })
//   .post((req, res, next) => {
//     try {
//       const { user, task, status } = req.body;
//       if (!user || !task) {
//         const err = new Error("Name and Task cannot be emtpty!");
//         err.status = 400;
//         throw err;
//       }
//       const newTask = {
//         id: tasks.length + 1,
//         user: user,
//         task: task,
//         status: status || "pending",
//         time: new Date().toLocaleTimeString(),
//       };
//       tasks.push(newTask);
//       res.status(201).json({
//         success: true,
//         message: "Task created successfully",
//         newTask,
//       });
//     } catch (err) {
//       next(err);
//     }
//   });

// router
//   .route("/:id")
//   .get((req, res, next) => {
//     try {
//       const id = parseInt(req.params.id);
//       const index = tasks.findIndex((task) => task.id === id);
//       if (index != -1) {
//         res.status(200).json({ success: true, task: tasks[index] });
//       } else {
//         const err = new Error("Task has not been created yet");
//         err.status = 404;
//         throw err;
//       }
//     } catch (err) {
//       next(err);
//     }
//   })
//   .put((req, res, next) => {
//     try {
//       const id = parseInt(req.params.id);
//       const { status } = req.body;
//       if (!status) {
//         const err = new Error("Status cannot be empty!");
//         err.status = 400;
//         throw err;
//       }
//       const index = tasks.findIndex((task) => task.id === id);

//       if (index != -1) {
//         tasks[index].status = status;
//         res.status(201).json({
//           success: true,
//           message: "Task updated!",
//           task: tasks[index],
//         });
//       } else {
//         const err = new Error("Task has not been created yet!");
//         err.status = 404;
//         throw err;
//       }
//     } catch (err) {
//       next(err);
//     }
//   })
//   .delete((req, res, next) => {
//     try {
//       const id = parseInt(req.params.id);
//       const index = tasks.findIndex((task) => task.id === id);
//       if (index != -1) {
//         const delTask = tasks.splice(index, 1);
//         res
//           .status(200)
//           .json({ success: true, message: "Task has been removed!", delTask });
//       } else {
//         const err = new Error("Task has not been created yet!");
//         err.status = 404;
//         throw err;
//       }
//     } catch (err) {
//       next(err);
//     }
//   });

// module.exports = router;













// const express = require("express");
// const morgan = require("morgan");

// const router = express.Router();

// let tasks = [];

// //get                                 
// router
//   .route("/")
//   .get((req, res, next) => {
//     try {
//       res.status(200).json({ success: true, tasks });
//     } catch (err) {
//       next(err);
//     }
//   })
//   .post((req, res, next) => {
//     try {
//       const { user, task, status } = req.body;
//       if (!user || !task) {
//         const err = new Error("Name and Task cannot be empty!");
//         err.status = 400;
//         throw err;
//       }
//       const newTask = {
//         id: tasks.length + 1,
//         user: user,
//         task: task,
//         status: status || "pending",
//         time: new Date().toLocaleTimeString(),
//       };
//       tasks.push(newTask);
//       res.status(201).json({
//         success: true,
//         message: "Task created successfully",
//         newTask,
//       });
//     } catch (err) {
//       next(err);
//     }
//   });

// router
//   .route("/:id")
//   .get((req, res, next) => {
//     try {
//       const id = parseInt(req.params.id);
//       const index = tasks.findIndex((task) => task.id === id);
//       if (index != -1) {
//         res.status(200).json({ success: true, task: tasks[index] });
//       } else {
//         const err = new Error("Task has not been created yet");
//         err.status = 404;
//         throw err;
//       }
//     } catch (err) {
//       next(err);
//     }
//   })
//   .put((req, res, next) => {
//     try {
//       const id = parseInt(req.params.id);
//       const { status } = req.body;
//       if (!status) {
//         const err = new Error("Status cannot be empty!");
//         err.status = 400;
//         throw err;
//       }
//       const index = tasks.findIndex((task) => task.id === id);

//       if (index != -1) {
//         tasks[index].status = status;
//         res.status(201).json({
//           success: true,
//           message: "Task updated!",
//           task: tasks[index],
//         });
//       } else {
//         const err = new Error("Task has not been created yet!");
//         err.status = 404;
//         throw err;
//       }
//     } catch (err) {
//       next(err);
//     }
//   })
//   .delete((req, res, next) => {
//     try {
//       const id = parseInt(req.params.id);
//       const index = tasks.findIndex((task) => task.id === id);
//       if (index != -1) {
//         const delTask = tasks.splice(index, 1);
//         res
//           .status(200)
//           .json({ success: true, message: "Task has been removed!", delTask });
//       } else {
//         const err = new Error("Task has not been created yet!");
//         err.status = 404;
//         throw err;
//       }
//     } catch (err) {
//       next(err);
//     }
//   });

// module.exports = router;
































import express from "express";
import logger from "./middlewares/logger.js";
import errorHandler from "./middlewares/errorHandler.js";
import handler404 from "./middlewares/404handler.js";
import menuRouter from "./routes/menuRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import customerRouter from "./routes/customerRoutes.js";
import authRouter from "./routes/authRoutes.js";
const app = express();

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.json({ message: "Welcome to Restaurant Ordering API" });
});
//mounting
app.use("/auth", authRouter);
app.use("/menu", menuRouter);
app.use("/customers", customerRouter);
app.use("/orders", orderRouter);

app.use(handler404);
app.use(errorHandler);

export default app;