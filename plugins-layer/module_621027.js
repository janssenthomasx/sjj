/**
 * Module: module_621027
 * Original ID: 621027
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = i(n(85093)),
c = n(477096);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
var f = "cbnt_body";
t.default = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = d(this, t))._getValueByPath = function(e, t) {

            return e.reduce((function(e, t) {

                return e  &&  e[t] ? e[t] : null
            }), t)
    },
e.type = "PAssemblyStrategy",
e
}
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "isVailableEnt",
        value: function(e) {

            return !!e  &&  (function(e) {

                return e  &&  e.metadata  &&  e.metadata.contentType  &&  e.metadata.contentType.isTypeOf([HSCatalog.ContentTypeEnum.CabinetDrawer, HSCatalog.ContentTypeEnum.CabinetFlipDoor, HSCatalog.ContentTypeEnum.CabinetDoor, HSCatalog.ContentTypeEnum.DrawerDoor, HSCatalog.ContentTypeEnum.DoorCore, HSCatalog.ContentTypeEnum.CabinetComponent])
            }(e)  ||  (t = e)  &&  t instanceof HSCore.Model.Content  &&  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CabinetDecoPanel)  ||  e instanceof HSCore.Model.PExtruding  ||  e instanceof HSCore.Model.PBox  ||  e instanceof HSCore.Model.PMolding);
        var t
    }
}, {

key: "isSuckable",
value: function(e) {

    var t = e.entity;
    return !!this.isVailableEnt(t)  &&  !!t.getMaterial(f)
}
}, {

key: "suck",
value: function(e) {

    var t = e.entity.getMaterial(f);
    if (t) return t.getMaterialData()
}
}, {

key: "isAppliable",
value: function(e, t) {

    if (!t  ||  HSApp.Util.Url.isDataUrl(t.textureURI)) return !1;
    var n = e.entity;
    return !!this.isVailableEnt(n)
}
}, {

key: "apply",
value: function(e, t) {

    var n, i = e.entity;
    n = t.paint  &&  t.paint.pattern  &&  t.paint.pattern.children ? Object.values(t.paint.pattern.children)[0].material : t.materialData, this._setComponentMaterial(i, f, n)
}
}, {

key: "getUndoData",
value: function(e) {

    var t = e.entity;
    return this._getUndoRedoData(t)
}
}, {

key: "getRedoData",
value: function(e) {

    var t = e.entity;
    return this._getUndoRedoData(t)
}
}, {

key: "_getUndoRedoData",
value: function(e) {

    var t, n = {
    },
i = e.getMaterial(f);
return i  &&  (t = i.getMaterialData()), n[f] = t, n
}
}, {

key: "undo",
value: function(e, t) {

    var n = e.entity;
    this._undoRedo(n, t)
}
}, {

key: "redo",
value: function(e, t) {

    var n = e.entity;
    this._undoRedo(n, t)
}
}, {

key: "_undoRedo",
value: function(e, t) {

    var n = t[f];
    this._setComponentMaterial(e, f, n)
}
}, {

key: "_findAllFakeDoorContents",
value: function(e) {

    var t = this,
    n = [];
    return e.forEachChild((function(e) {

        if ("doorAssembly"  ==  e.localId  &&  e instanceof HSCore.Model.PContent) {

            var i = e.getContent(),
            a = t._getValueByPath(["metadata", "userFreeData", "defaultValues"], i);
            i.forEachChild((function(e) {

                e.localId  &&  (0, c.isFakeDoor)(e.localId, a)  &&  n.push(e.getContent())
            }))
    }
})), n
}
}, {

key: "_isComponentFilter",
value: function() {

    var e = HSApp.App.getApp().selectionManager.getCurrentFilter();
    return e  &&  e instanceof CabinetComponentFilter
}
}, {

key: "_setComponentMaterial",
value: function(e, t, n) {

    Object.values(e.parents)[0];
    var i = e;
    HSCatalog.ContentTypeEnum.CabinetZipBoardL, HSCatalog.ContentTypeEnum.CabinetZipBoardI, HSCatalog.ContentTypeEnum.Countertop, HSCatalog.ContentTypeEnum.CustomizedCabinet, HSCatalog.ContentTypeEnum.CustomizedWardrobe, HSCatalog.ContentTypeEnum.CabinetLightBoard, HSCatalog.ContentTypeEnum.CabinetDrawerBody;
    if (n) {

        var a = i.getMaterial(t);
        (a = a ? a.clone() : new HSCore.Material.Material).set(n), i instanceof HSCore.Model.PAssembly  ||  i instanceof HSCore.Model.PExtruding  ||  i instanceof HSCore.Model.PBox  ||  i instanceof HSCore.Model.PMolding ? i.setMaterial(a) : i.setMaterial(t, a)
    } else i.setMaterial(t, void 0)
}
}])
}(u.default)
}
