/**
 * Module: module_85093
 * Original ID: 85093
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
o = n(518193),
s = n(635589);
t.default = function() {

    return (0, r.default)((function e() {

        (0, a.default)(this, e), this.type = "Strategy"
    }), [{

        key: "isSuckable",
        value: function(e) {

            throw "need to be implemented"
        }
}, {

key: "suck",
value: function(e) {

    throw "need to be implemented"
}
}, {

key: "isAppliable",
value: function(e, t) {

    throw "need to be implemented"
}
}, {

key: "apply",
value: function(e, t) {

    throw "need to be implemented"
}
}, {

key: "getUndoData",
value: function(e) {

    throw "need to be implemented"
}
}, {

key: "getRedoData",
value: function(e) {

    throw "need to be implemented"
}
}, {

key: "undo",
value: function(e, t) {

    throw "need to be implemented"
}
}, {

key: "redo",
value: function(e, t) {

    throw "need to be implemented"
}
}, {

key: "_getMaterialData",
value: function(e) {

    return e  &&  e instanceof s.HSCore.Material.Material ? e.getMaterialData().clone() : e.clone()
}
}, {

key: "_getMaterialDataFromSuckInfo",
value: function(e) {

    if (e.materialData) return e.materialData.clone()
}
}, {

key: "_prepareBrickPattern",
value: function(e, t) {

    return e  &&  t ? e instanceof s.HSPaveSDK.DefaultPattern ? new Promise((function(e) {

        return e(t)
    })) : new Promise((function(n) {

    o.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.prepareBrickPattern(e).then((function(e) {

        var i = s.HSCore.Util.Meta.createPaveMetaFromGeneratedMaterial(e);
        t.seekId = i.seekId, t.normalTexture = "", n()
    }))
})) : new Promise((function(e) {

return e()
}))
}
}, {

key: "commitRequest",
value: function(e, t) {

    var n = s.HSCore.Doc.getDocManager().transManager,
    i = n.createRequest(HSFPConstants.RequestType.MaterialBrush, [this.type, e, t]);
    n.commitAsync(i)
}
}])
}()
}
