/**
 * Module: EditWallPaperRequest
 * Original ID: 910028
 * Exports: EditWallPaperRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditWallPaperRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
var d = HSApp.Util.Core.define("".concat("hsw.plugin.walldecoration", ".req")),
p = t.EditWallPaperRequest = function(e) {

    function t(e, n, i) {

        var o;
        (0, a.default)(this, t),
        (o = c(this, t)).wall = e,
        o.faceType = n;
        var r = o.wall.getMaterial(o.faceType);
        return o.savedMaterial = r.dump()[0],
        o._materialData = i,
        o.PaintService = HSApp.PaintPluginHelper.Util.PaintService,
        o
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            this._editWallPaper(this._materialData.dump()[0])
        }
}, {

key: "_editWallPaper",
value: function(e) {

    if (this.wall.getMaterial(this.faceType).load(e), this.PaintService.isMixPainted(this.wall, this.faceType)) {

        var t = this.PaintService.getMixPaintData(this.wall, {

            face: this.faceType,
            mixedPanelOriginData: !0,
            applyMaterialToAll: !0
        });
    this.PaintService.mixPaint(this.wall, t, {

        face: this.faceType
    })
} else {

var n = this.PaintService.getNormalPaintData(this.wall, {

    face: this.faceType
});
this.PaintService.normalPaint(this.wall, n, {

    face: this.faceType
})
}
}
}, {

key: "onUndo",
value: function() {

    this._editWallPaper(this.savedMaterial)
}
}, {

key: "onRedo",
value: function() {

    this._editWallPaper(this._materialData.dump()[0])
}
}])
}(HSCore.Transaction.Request);
d.EditWallPaperRequest = p
}
