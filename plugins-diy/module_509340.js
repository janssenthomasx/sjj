/**
 * Module: module_509340
 * Original ID: 509340
 */

(e, t) => {

    "use strict";

    function n(e, t, n) {

        var o = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : null;
        return n = n  ||  [],
        e.forEach((function(e) {

            a(e, t, n, o)
        })),
    n
}

function a(e, t, n) {

    var o = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : null;
    return n = n  ||  [],
    e.contentType  &&  e.contentType.isTypeOf(t) ? o  &&  o(e)  ||  n.push(e) : e.children  &&  Object.values(e.children).length  &&  e.forEachChild((function(e) {

        a(e, t, n, o)
    })),
n
}

function o(e, t) {

    return HSCore.Util.Entity.isChildOf(e, t)
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.getEntitiesByContentType = a,
t.getEntitiesByContentTypeFromEntities = n,
t.getValueByPath = function(e, t) {

    return e.reduce((function(e, t) {

        return e  &&  e[t] ? e[t] : null
    }), t)
},
t.isChildOf = o,
t.setDoorBoardThickness = function(e, t) {

    HSCore.Util.Entity.traverseApplyFuncForEntities(e, (function(e) {

        if (e instanceof HSCore.Model.PAssembly) {

            var n = e.getStateById("ID_door_thickness");
            n  &&  (n.__value = t, e.compute())
        }
})),
n(e, HSCatalog.ContentTypeEnum.ParamSwingDoor, [], (function(e) {

    return o(e, HSCatalog.ContentTypeEnum.ParamDrawer)
})).forEach((function(e) {

e.__YLength.value = t, e.compute()
}))
}
}
