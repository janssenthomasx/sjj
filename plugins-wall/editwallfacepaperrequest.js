/**
 * Module: EditWallFacePaperRequest
 * Original ID: 889977
 * Exports: EditWallFacePaperRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditWallFacePaperRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = n(635589);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.EditWallFacePaperRequest = function(e) {

    function t(e, n, i, o) {

        var r;
        if ((0, a.default)(this, t), (r = u(this, t)).face = e, r.faceGroup = i, r.sourceFace = o, r.face) {

            var l = c.HSCore.Material.Util.getEntityMaterial(e);
            c.HSCore.Util.FaceGroup.getGroupFaces(e).forEach((function(e) {

                return c.HSCore.Util.Paints.disconnectFromFaceGroup(e)
            })),
        r.savedMaterial = l.clone()
    } else if (r.faceGroup) {

    r.savedMaterial = [];
    var s = {
    };
r.faceGroup.forEach((function(e) {

    var t = c.HSCore.Material.Util.getEntityMaterial(e),
    n = t;
    t.mixpaint  &&  t.mixpaint.faceGroupId  &&  (s[t.mixpaint.faceGroupId] ? n.mixpaint = s[t.mixpaint.faceGroupId] : (s[t.mixpaint.faceGroupId] = n.mixpaint, n.mixpaint.faceEntity = t.mixpaint.faceEntity)), r.savedMaterial.push(n)
}))
}
return r._materialData = n.clone(),
r.PaintService = HSApp.PaintPluginHelper.Util.PaintService,
r
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            this.face ? this._editWallPaper(this._materialData) : this.faceGroup  &&  this._editWallPaperForFaceGroup(this._materialData)
        }
}, {

key: "_initSketch2d",
value: function(e) {

    e.sketch2d.refreshSketchByMixPave(e.mixPave)
}
}, {

key: "_clearSketch2d",
value: function(e) {

    e.sketch2d.clearSketch()
}
}, {

key: "_modifyPolygonData",
value: function(e, t) {

    var n = .001,
    i = e.mixpaint.sketch2d;
    if (!t  ||  !i.background) return e;
    var a = e.mixpaint;
    this._initSketch2d(a);
    var o = c.HSCore.Util.Math.getBounds(t),
    r = c.HSCore.Util.Math.getBounds(i.background.getFirstPolygonOuter());
    if (!r  ||  !o  ||  o.length < 3  ||  r.length < 3) return this._clearSketch2d(a), e;
    if (o[2]  <=  r[2]  ||  c.HSCore.Util.Math.nearlyEquals(o[2], r[2], n)) return this._clearSketch2d(a), e;
    i.background.setFromData(t);
    var l = [];
    return i.faces.forEach((function(e) {

        e.outerLoop.curves.forEach((function(e) {

            if (e instanceof c.HSCore.Model.Line2d  &&  e.from  &&  e.to  &&  c.HSCore.Util.Math.nearlyEquals(e.from.x, r[2], n)  &&  c.HSCore.Util.Math.nearlyEquals(e.to.x, r[2], n)) {

                var t = [{

                        from: {

                            x: e.from.x,
                            y: e.from.y
                        },
                    to: {

                        x: o[2],
                        y: e.from.y
                    },
                type: HSConstants.ModelClass.Line2d
            }, {

            from: {

                x: o[2],
                y: e.from.y
            },
        to: {

            x: o[2],
            y: e.to.y
        },
    type: HSConstants.ModelClass.Line2d
}, {

from: {

    x: o[2],
    y: e.to.y
},
to: {

    x: e.from.x,
    y: e.to.y
},
type: HSConstants.ModelClass.Line2d
}, {

from: {

    x: e.from.x,
    y: e.to.y
},
to: {

    x: e.from.x,
    y: e.from.y
},
type: HSConstants.ModelClass.Line2d
}],
a = [{

        x: e.from.x,
        y: e.from.y
    }, {

    x: o[2],
    y: e.from.y
}, {

x: o[2],
y: e.to.y
}, {

x: e.from.x,
y: e.to.y
}, {

x: e.from.x,
y: e.from.y
}];
i.addCurvesPath(t, a), l.push(e)
}
}))
})), i.removeCurves(l), this._clearSketch2d(a), e
}
}, {

key: "_getFaceOuter",
value: function(e) {

    var t = HSApp.App.getApp().geometryManager.getGeometryObject(e.id);
    if (t  &&  t.faceInfo  &&  t.faceInfo.outer) return t.faceInfo.outer
}
}, {

key: "_getFaceGroupInfo",
value: function(e) {

    var t = "",
    n = {
    },
i = 0,
a = 0;
return e.forEach((function(e) {

    var o = c.HSCore.Util.Face.getFaceType(e),
    r = c.HSCore.Util.Paints.getPaintBoundingSize(e, o);
    r.left  +=  a, a  +=  r.width, 0   == =  i  &&  (i = r.height), n[e.id] = r, t  +=  ""   == =  t ? e.id : ";" + e.id
})), {

faceGroupId: t,
faceGroupBoundMap: n,
background: [{

        x: 0,
        y: 0
    }, {

    x: 0,
    y: i
}, {

x: a,
y: i
}, {

x: a,
y: 0
}]
}
}
}, {

key: "_editWallPaper",
value: function(e) {

    if (e.mixpaint  &&  (e.mixpaint.clearFaceGroup(), e.mixpaint.faceEntity = this.face, !(this.face instanceof c.HSCore.Model.Floor))) {

        var t = this._getFaceOuter(this.face);
        e = this._modifyPolygonData(e, t)
    }
if (this.face.material = e, !this.PaintService.isMixPainted(this.face)) {

    var n = this.PaintService.getNormalPaintData(this.face, {

        face: void 0
    });
this.PaintService.normalPaint(this.face, n, {

    face: void 0
})
}
c.HSCore.Util.Paints.updateEntityPaints(this.face)
}
}, {

key: "_editWallPaperForFaceGroup",
value: function(e) {

    var t = this;
    if (!e.mixpaint  &&  this.sourceFace) {

        var n = this.PaintService.getMixPaintData(this.sourceFace, {

            face: c.HSCore.Util.Face.getFaceType(this.sourceFace),
            mixedPanel: !0
        });
    e.mixpaint = new c.HSCore.Model.MixPaint, e.mixpaint.loadMigrationData(n, e.patterns)
}
if (e.mixpaint) {

    var i = this._getFaceGroupInfo(this.faceGroup);
    e.mixpaint.faceGroupId = i.faceGroupId, e.mixpaint.faceGroupBoundMap = i.faceGroupBoundMap, (e = this._modifyPolygonData(e, i.background)).mixpaint.faceEntity = this.faceGroup[0]
}
this.faceGroup.forEach((function(t) {

    var n = e.cloneDeep();
    n.mixpaint = e.mixpaint, t.material = n
})), e.mixpaint  ||  this.faceGroup.forEach((function(e) {

var n = t.PaintService.getNormalPaintData(e, {

    face: void 0
});
t.PaintService.normalPaint(e, n, {

    face: void 0
})
})), this.faceGroup.forEach((function(e) {

c.HSCore.Util.Paints.updateEntityPaints(e)
}))
}
}, {

key: "_undoForFaceGroup",
value: function(e) {

    for (var t = 0; t < this.faceGroup.length; t++) this.faceGroup[t].material = e[t]
}
}, {

key: "onUndo",
value: function() {

    this.face ? this._editWallPaper(this.savedMaterial) : this.faceGroup  &&  this._undoForFaceGroup(this.savedMaterial)
}
}, {

key: "onRedo",
value: function() {

    this.face ? this._editWallPaper(this._materialData) : this.faceGroup  &&  this._editWallPaperForFaceGroup(this._materialData)
}
}])
}(c.HSCore.Transaction.Request)
}
