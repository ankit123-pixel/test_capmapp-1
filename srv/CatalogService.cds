using {
    anubhav.db.master,
    anubhav.db.transaction
} from '../db/datamodel';

using {cappo.cds} from '../db/CDSViews';

service CatalogService @(path: 'CatalogService') {

    entity EmployeeSet        as projection on master.employees;

    // entity Currency as projection on transaction.poitems;
    entity POs    @(odata.draft.enabled:true)              as
        projection on transaction.purchaseorder {
            *,
            Items,
            case
                OVERALL_STATUS
                when 'P'
                     then 'Paid'
                when 'A'
                     then 'Approved'
                when 'X'
                     then 'Rejected'
                when 'N'
                     then 'New'
            end as OverallStatus : String(15),
            @UI.Hidden: true
            case
                OVERALL_STATUS
                when 'P'
                     then '3'
                when 'A'
                     then '3'
                when 'N'
                     then '2'
                when 'X'
                     then '1'
                when 'R'
                      then '2'
            end as ColorCode     : Integer
        }
        actions {
            @Common: {SideEffects: {
                $Type           : 'Common.SideEffectsType',
                TargetProperties: ['in/GROSS_AMOUNT'],
            }, }
            
            action boost();

             @Common: {SideEffects: {
                $Type           : 'Common.SideEffectsType',
                TargetProperties: ['in/OVERALL_STATUS'],
            }, }
            
            action setOrderProcessing();
        };

    function getOrderDefaults() returns POs;
    function GetLargestPO() returns POs;
    entity POItems         as projection on transaction.poitems;
    entity BusinessPartnerSet as projection on master.businesspartner;
    entity AddressSet         as projection on master.address;
    entity ProductSet         as projection on master.product;
// entity ProductCDS as projection on cds.CDSViews.ProductView{
//     *,
//     To_Items
// };
// entity ItemView as projection on cds.CDSViews.ItemView;

}
