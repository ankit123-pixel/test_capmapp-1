//to make your project artifacts unique
namespace com.invenio;

using {com.reuse} from './reuse';
using {cuid,managed,temporal } from '@sap/cds/common';

context master {

    entity student: reuse.address {
        key id      : reuse.Guid;
            name    : String(80);
            //creating a foreign key - column name wil be class_id
            class   : Association to semester;
            backlog : Boolean;
            age     : Int16;
    }

    entity semester {
        key id             : reuse.Guid;
            semester       : String(40);
            specialization : String(40);
            hod            : String(80);
    }

    entity books{
       key id: reuse.Guid;
       name:String(34);
       author:String(23)
    }

}

context trans{
    entity subscription:cuid,managed,temporal{
     student: Association to one master.student;
     books:Association to one master.books;
    } 
}