const { orderBy, func } = require("@sap/cds/lib/ql/cds-ql");

module.exports = cds.service.impl(async function () {
  const { POs, EmployeeSet } = this.entities;

  //Generic handler
  this.before('UPDATE', EmployeeSet, (req)=>{
    console.log("reached here" + req.data.salaryAmount);
    if (parseFloat(req.data.salaryAmount) >= 1000000) {
      req.error(500, "requested salary is not allowed");
    }
  });
//////////////
  this.on("boost", async function (req, res) {
    try {
      const ID = req.params[0];
      console.log("Hey Punam you gave me id ", JSON.stringify(ID));
      const tx = cds.tx(req);
      await tx
        .update(POs)
        .with({
          GROSS_AMOUNT: { "+=": 20000 },
        })
        .where(ID);
    } catch (error) {
      return "Error" + error.toString();
    }
  });

  this.on("GetLargestPO", async function (req, res) {
    try {
      const tx = cds.tx(req);
      //Select single * from db order by amount desc;
      const reply = await tx
        .read(POs)
        .orderBy({
          GROSS_AMOUNT: "desc",
        })
        .limit(1);
      return reply;
    } catch (error) { }
  });

  this.on('getOrderDefaults', (req,res)=>{
     return { 
      "OVERALL_STATUS" : 'N'
    };
  });

  this.on('setOrderProcessing',POs, async(req,res)=>{
     const tx = cds.tx(req);
     await tx.update(POs, req.params[0].ID).set({OVERALL_STATUS: 'A'});
  });
});
