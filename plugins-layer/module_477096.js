/**
 * Module: module_477096
 * Original ID: 477096
 */

(e, t) => {

    "use strict";

    function n(e, t, n) {

        if (!t) return !1;
        var i = Array.isArray(n) ? n : [n],
        a = t.find((function(t) {

            var n = t.equation.split(" ").join("").toLowerCase(),
            a = (e + "_opening").toLowerCase();
            return i.map((function(e) {

                return "".concat(a, "=").concat(e)
            })).includes(n)
    }));
return !!a
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.findDoorByOpening = n,
t.getTopPAssembly = t.getParentPAssembly = void 0,
t.isFakeDoor = function(e, t) {

    return n(e, t, ["61"])
},
t.isSuckableEntity = void 0;
t.getTopPAssembly = function(e) {

    var t = null;
    if (e.parents  &&  Object.values(e.parents)[0] instanceof HSCore.Model.Floorplan) return e;
    for (; e = i(e);) t = e;
    return t
};
var i = t.getParentPAssembly = function(e) {

    if (e  &&  e.parents) {

        var t = Object.values(e.parents)[0];
        return t instanceof HSCore.Model.PAssembly ? t : e._host  &&  e._host instanceof HSCore.Model.PAssembly  &&  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CabinetAppliance) ? e._host : t instanceof HSCore.Model.PContent  &&  Object.values(t.parents)[0] instanceof HSCore.Model.PAssembly ? Object.values(t.parents)[0] : void 0
    }
};
t.isSuckableEntity = function(e) {

    var t = e.entity;
    return !!t  &&  (!(function(e) {

        return e  &&  e.metadata  &&  e.metadata.contentType  &&  e.metadata.contentType.isTypeOf([HSCatalog.ContentTypeEnum.CabinetDrawer, HSCatalog.ContentTypeEnum.CabinetFlipDoor, HSCatalog.ContentTypeEnum.CabinetDoor, HSCatalog.ContentTypeEnum.DrawerDoor, HSCatalog.ContentTypeEnum.DoorCore, HSCatalog.ContentTypeEnum.CabinetComponent])
    }(t)  ||  function(e) {

    return e  &&  e instanceof HSCore.Model.Content  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CabinetDecoPanel)
}(t)  ||  t instanceof HSCore.Model.PExtruding  ||  t instanceof HSCore.Model.PBox  ||  t instanceof HSCore.Model.PMolding)  &&  HSApp.PaintPluginHelper.Util.BlockUtil.isSuckableBlock(e))
}
}
