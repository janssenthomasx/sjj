/**
 * Module: module_trackUseModel
 * Original ID: trackUseModel
 */

function() {

    return function(e) {

        T.track(HSApp.Util.EventGroupEnum.Catalog, "catalog_use_material_pick_up_model_event", {

            sModelID: e.id
        })
}(e)
}
