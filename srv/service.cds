using {anubhav.db.master} from '../db/datamodel';

service MyService @(path: 'MyService'){
    function hello(name: String) returns String;

//@readonly
@Capabilities : { Readable: true, Deletable:false, Insertable: false, Updatable:false}
entity ReadEmployeeSet as projection on master.employees;

}
