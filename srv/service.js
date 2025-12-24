const cds = require('@sap/cds');
const{log} =  require('console');
const { employees } = cds.entities('anubhav.db.master');

module.exports = function (srv) {
    //DPC extension class in ABAP
    srv.on('hello', function (req, res) {
        let name = req.data.name;
        return 'Hello ' + name;
    });


    srv.on("READ", "ReadEmployeeSet", async function (req, res) {
        let result = [];

        //Example:1 - Return Hardcoded data

        result.push({ "ID": "Dummy", "nameFirst": "Christiano", "nameLast": "Ronaldo" });

        //Example:2- get to 10 records manually

        result = cds.tx(req).run(SELECT.from(employees).limit(10));

        //Example:3 -  get to 10 records manually where sal amount >= 90000
        result =  await cds.tx(req).run(SELECT.from(employees).limit(10).where({
            salaryAmount: { '>=': 90000 }
        }));

  
        //Example:4- Total sal of those 10 employess whose individual sal greater than 90000
        var tot;
        for(let i = 0; i< result.length; i++){
            const ele = result[i];
            tot = tot + parseInt(result[i].salaryAmount);
        }
        log("print",)
        result.splice(1,0,
            {"ID":"TOTAL", "salaryAmount":tot}
        );

        return result;
    });


}
