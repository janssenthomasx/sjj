/**
 * Module: module_626289
 * Original ID: 626289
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
u = i(n(85093));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = c(this, t)).type = "CurtainStrategy",
        e
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "isSuckable",
        value: function(e) {

            if (e.entity instanceof HSCore.Model.Curtain) {

                var t = e.entity,
                n = e.meshId,
                i = this._getWebglEntity(t),
                a = this._getComponentNameByMeshId(i, n);
                return !!a  &&  !!t.getMaterial(a)
            }
        return !1
    }
}, {

key: "suck",
value: function(e) {

    var t = e.entity,
    n = e.meshId,
    i = this._getWebglEntity(t),
    a = this._getComponentNameByMeshId(i, n);
    if (a) {

        var r = t.getMaterial(a);
        return r ? {

            materialData: r.getMaterialData()
        } : void 0
}
}
}, {

key: "isAppliable",
value: function(e, t) {

    return !(!(t  &&  t.materialData  &&  t.materialData.textureURI)  ||  HSApp.Util.Url.isDataUrl(t.materialData.textureURI))  &&  e.entity instanceof HSCore.Model.Curtain
}
}, {

key: "apply",
value: function(e, t) {

    var n = e.entity,
    i = e.meshId,
    a = this._getWebglEntity(n),
    r = this._getComponentNameByMeshId(a, i);
    if (!r) return !1;
    var o = this._getMaterialDataFromSuckInfo(t);
    this._setComponentMaterial(n, r, o)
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

    for (var n in HSCore.Model.CurtainComponentEnum) {

        var i = HSCore.Model.CurtainComponentEnum[n],
        a = t[i];
        this._setComponentMaterial(e, i, a)
    }
}
}, {

key: "_getUndoRedoData",
value: function(e) {

    var t = {
    };
for (var n in HSCore.Model.CurtainComponentEnum) {

    var i = HSCore.Model.CurtainComponentEnum[n],
    a = void 0,
    r = e.getMaterial(i);
    r  &&  (a = r.getMaterialData()), t[i] = a
}
return t
}
}, {

key: "_getWebglEntity",
value: function(e) {

    return HSApp.App.getApp().getActive3DView().displayList[e.ID]
}
}, {

key: "_getComponentNameByMeshId",
value: function(e, t) {

    var n;
    for (var i in HSCore.Model.CurtainComponentEnum) {

        var a = HSCore.Model.CurtainComponentEnum[i],
        r = e.getCompomentMeshes(a);
        if (r  &&  !(r.length  <=  0))
        if (r.find((function(e) {

            return HSApp.View.T3d.Util.getMeshId(e)  ==  t
        }))) {

        n = a;
        break
    }
}
return n
}
}, {

key: "_setComponentMaterial",
value: function(e, t, n) {

    if (n) {

        var i = e.getMaterial(t);
        (i = i ? i.clone() : new HSCore.Material.Material).set(n), e.setMaterial(t, i)
    } else e.setMaterial(t, void 0)
}
}])
}(u.default)
}
