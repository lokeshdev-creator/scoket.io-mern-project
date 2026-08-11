const { connection } = require("mongoose");
const { Server, Socket } = require("socket.io");

let connections={}
let messages={}
let timeOnline={}

module.exports.connectToSocket = (server)=>{
     const io = new Server(server,{
          cors:{
               origin: "*",
               mmethods:["GET","POST"],
               allowedHeaders:["*"],
               credentials: true
          }
     });


     io.on("connection",(Socket)=>{

          //when a new person join a call
          Socket.on("join-call",(path)=>{

               if(connections[path]===undefined){
                    connections[path]=[]
               }
               connections[path].push(Socket.id)

               timeOnline[Socket.id]=new Date();

               for(let a=0;a<connections[path].length;i++){
                    io.to(coonections[path][a]).emit("user-joined",Socket.id,connections[path]);
               }

               if(message[path] !== undefined){
                    for(let a=0;a<messages[path].length;++a){
                         io.to(Socket.id).emit("chat-message",message[path][a]['data'],
                              messages[path][a]['sender'],message[path][a]['socket-id-sender']
                         )
                    }
               }
          });
          
          //send a signal back to client
          Socket.on("signal",(toId,message)=>{
               io.to(toId).emit("siginal",Socket.id,message);
          })

          Socket.on("chat-message",(data,sender)=>{
               const [matchingRoom,found]=Object.entries(connections)
               .reduce(([room,isfound],[roomkey,roomvalue])=>{
                    if(!isfound && roomvalue.include(Socket.id)){
                         return [roomkey,true];
                    }
                    return [room,isfound];
               },['',false]);

               if(found==true){
                    if(messages[matchingRoom]===undefined){
                         messages[matchingRoom]=[]
                    }
                    message[matchingRoom].push({'sender':sender,"data":data,"socket-id-sender":Socket.id})
                    console.log("message",Key,":",sender,data)

                    connections[matchingRoom].foreach((elem)=>{
                         io.to(elem).emit("chat-messgae",data,sender,socket.id)
                    })
               }
          })

          Socket.on("disconnect",()=>{
               var difftime = Math.abs(timeOnline[Socket.id] - new Date())

               var key

               for(const [k,v] of JSON.parse(JSON.stringify(Object.entries(connections))) ){
                    for(let a=0;a<v.length;++a){
                         if(v[a] === Socket.id){
                              key = k;
                              for(let a=0;a<connections[key].length;++a){
                                   io.to(connections[key][a]).emit('user-left',Socket.id)
                              }
                              var index=connections[key].indexof(Socket.id)

                              connections[key].splice(index,i)

                              if(connections[key].length === 0){
                                   delete connections[key];
                              }
                         }
                    }
               }
          })
     })
     return io;
}

