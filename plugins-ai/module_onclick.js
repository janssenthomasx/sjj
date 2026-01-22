/**
 * Module: module_onClick
 * Original ID: onClick
 */

function() {

    return function(e) {

        var t = e.name,
        o = Object.assign(e, {

            topicType: n
        });
    "fp"   == =  HSApp.Config.TENANT  &&  (o = Object.assign(e, {

        poolId: e.id
    }));
var i = HSApp.Util.EventTrack.instance();
"fp"   == =  HSApp.Config.TENANT ? i.track(HSApp.Util.EventGroupEnum.ModelChannel, "list_click_event", {

    pool_id: e.id
}) : i.track(HSApp.Util.EventGroupEnum.Catalog, "open_model_column_event", {

sColumnNo: t
}),
a(o)
}(t)
}
