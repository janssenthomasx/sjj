/**
 * Module: module_55766
 * Original ID: 55766
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isCustomDoor = function(e) {

    var t = e.customizationContentType;
    return t instanceof Array  &&  t.some((function(e) {

        return ["RoomDoor", "roomWindow"].includes(e)
    }))
},
t.isHXRR = function() {

    return "true"   == =  HSApp.Util.Url.getQueryStrings().hxrr
}
}
