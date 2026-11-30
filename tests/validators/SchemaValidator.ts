import Ajv from "ajv";
export class SchemaValidator {



    static validateSchema(body:any, schema:any): boolean{


   const ajv = new Ajv();
    const validatebody = ajv.compile(schema);
     const result = validatebody(body);


     console.log(result);
    if (!result) {
        console.log(validatebody.errors);
      }
      
        
        return result;
    }







}