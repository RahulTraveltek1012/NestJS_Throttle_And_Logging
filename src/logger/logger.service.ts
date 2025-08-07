import { ConsoleLogger, Injectable } from "@nestjs/common";
import * as fs from 'fs';
import {promises as fsPromises} from 'fs';
import * as path from 'path';


@Injectable()
export class MyLoggerService extends ConsoleLogger {

  async logToFile(entry) {
    const formattedEntry = `${Intl.DateTimeFormat('en-IN', {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    }).format(new Date())}\t${entry}\n`


    // fsPromises --> uses promise on async methods like mkdir or appendFile
    // so that we can later use await and carry out the function instead of
    // using callbacks like the older times.
    try {

      // path.join() -->
      //  __dirname : current directory (logger)
      //  '..' : Go up one level (src)
      //  '..' : Go up one level (root)
      //  'logs' : append 'logs' to the root --> root/logs
      // fs.existsSync checks wheter root/logs exists, if not, it creates 
      // one using fsPromises.mkdir

      if (!fs.existsSync(path.join(__dirname, '..', '..', 'logs'))){
        await fsPromises.mkdir(path.join(__dirname, '..', '..', 'logs'))
      }


      // We then append the myLOgFile.log with our formattedEntry  

      await fsPromises.appendFile(path.join(__dirname, '..', '..', 'logs', 'myLogFile.log'), formattedEntry)
    } 
    
    catch (err) {
      if (err instanceof Error) {
        console.log(err.message)
      }
    }
  }



  log(message: any, context?: string) {
    // context --> Label or Tag that traces where 
    // the log or error originates from in the App.
    const entry = `[${context}]\t${message}`;
    this.logToFile(entry);

    // super.log() --> calls the default log() method of ConsoleLogger
    // We use super when we want to carry out the method defined in the 
    // parent class but alsn want some modification of our own without 
    // overriding the original method.

    // So, first we ovverride with --> log(){}
    // Then inside it we call --> super.log() to call on parent class defined method.
    super.log(message, context);
  }

  error(message: string | object, stackOrContext?: string) {
    const entry = `[${stackOrContext}]\t${message}`;
    this.logToFile(entry);
    super.error(message, stackOrContext);
  }
}