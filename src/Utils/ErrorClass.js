 export class customError extends Error{
 constructor(statusCode,message){
  super(message);   // call base error constructor
  this.message = message;          //set the error
  this.statusCode = statusCode     //add statuscode
 }
}