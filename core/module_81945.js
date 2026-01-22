/**
 * Module: module_81945
 * Original ID: 81945
 */

(e, t) => {

    "use strict";

    function o(e) {

        return e instanceof HSCore.Model.DAssembly  ||  e instanceof HSCore.Model.DContent  ||  e instanceof HSCore.Model.DExtruding  ||  e instanceof HSCore.Model.DMolding  ||  e instanceof HSCore.Model.DSweep
    }
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.isAlloyDoorWindow = t.getDHolesOfDModel = t.isFlagOnTraceComponentParents = t.isFlagOnTraceParents = t.isDModel = void 0,
t.isDModel = o,
t.isFlagOnTraceParents = function (e, t) {

    return !(!e  ||  !o(e))  &&  (!!e.isFlagOn(t)  ||  e.getParentsInPath().some((e => e.isFlagOn(t))))
},
t.isFlagOnTraceComponentParents = function (e, t) {

    if (!e  ||  !o(e)) return !1;
    if (e.isFlagOn(t)) return !0;
    const i = e.getParentsInPath(),
    n = i.findIndex((e => o(e)));
    return i.slice(n + 1).some((e => e.isFlagOn(t)))
},
t.getDHolesOfDModel = function (e) {

    return e  &&  e instanceof HSCore.Model.DAssembly ? Object.values(e.children).filter((e => e instanceof HSCore.Model.DHole)) : []
},
t.isAlloyDoorWindow = function (e) {

    if (e instanceof HSCore.Model.DAssembly) return e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedProductsAlloyDoorWindow)
}
}
