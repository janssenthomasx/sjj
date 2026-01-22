/**
 * Module: module_92121
 * Original ID: 92121
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(635589);

function p(e, t, n) {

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

function g(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = p(this, t))._content = e,
        i._resizeSpec = i._getResizeSpec(e, n, a),
        i._targetSize = Object.assign({

            x: e.XSize,
            y: e.YSize,
            z: e.ZSize
        }, n),
    i._offset = Object.assign({

        x: 0,
        y: 0,
        z: 0
    }, a),
i._slabOpeningAffectedWallFaces = void 0,
i
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            return this._applyResizeSpec(this._applyResizeSpecForContent.bind(this)), u.HSCore.Util.Content.isSlabOpening(this._content)  &&  this._content.build(), (this._content instanceof u.HSCore.Model.NCustomizedBeam  ||  this._content instanceof u.HSCore.Model.NCustomizedStructure)  &&  this._content.rebuild(), g(t, "onCommit", this, 3)([]), this._content
        }
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([])
}
}, {

key: "onCompose",
value: function(e) {

    if (e.type  ! ==   HSFPConstants.RequestType.ResizeContent) return !1;
    var t = e.data,
    n = t[0];
    if (this._content  ! ==   n) return !1;
    var a = t[1],
    o = Object.assign({

        x: 0,
        y: 0,
        z: 0
    }, t[2]);
return this._targetSize.x = a.x ? a.x : this._targetSize.x, this._targetSize.y = a.y ? a.y : this._targetSize.y, this._targetSize.z = a.z ? a.z : this._targetSize.z, this._offset.x  +=  o.x, this._offset.y  +=  o.y, this._offset.z  +=  o.z, !0
}
}, {

key: "getComposeSpec",
value: function() {

    return [this._content, this._targetSize, this._offset]
}
}, {

key: "_getResizeSpec",
value: function(e, t, n) {

    t = Object.assign({

        x: e.XSize,
        y: e.YSize,
        z: e.ZSize
    }, t), n = Object.assign({

    x: 0,
    y: 0,
    z: 0
}, n);
var a = {

    XSize: t.x,
    YSize: t.y,
    ZSize: t.z,
    x: e.x + n.x,
    y: e.y + n.y,
    z: e.z + n.z
};
return e instanceof u.HSCore.Model.Opening  &&  e.supportPM()  &&  (a.archHeight = e.archHeight), a
}
}, {

key: "_getRestoreSpec",
value: function(e) {

    var t = {

        XSize: e.XSize,
        YSize: e.YSize,
        ZSize: e.ZSize,
        x: e.x,
        y: e.y,
        z: e.z
    };
return e instanceof u.HSCore.Model.Opening  &&  e.supportPM()  &&  (t.archHeight = e.archHeight), t
}
}, {

key: "_applyResizeSpec",
value: function(e) {

    var t = e(this._content, this._resizeSpec);
    t  &&  (this._resizeSpec = t), this._content instanceof u.HSCore.Model.Opening  &&  this._content.refreshBothWallFaceGeometry()
}
}, {

key: "_applyResizeSpecForContent",
value: function(e, t) {

    var a = this._getRestoreSpec(e);
    if (e.YSize  ! ==   t.YSize  &&  (e.roomSnapEnable = !1), e.x = t.x, e.y = t.y, e.z = t.z, e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Ceiling)) {

        var o = u.HSCore.Util.Layer.getEntityLayer(e);
        n.g.assert(o, "failed to retrieve layer for ".concat(e.tag));
        var i = o ? o.height : e._floorplan.scene.activeLayer.height;
        e.z = i - t.ZSize
    }
return e.resize(t.XSize, t.YSize, t.ZSize, t.archHeight), a
}
}, {

key: "_restoreResizeSpecForContent",
value: function(e, t) {

    var n = this._getRestoreSpec(e);
    return e.resize(t.XSize, t.YSize, t.ZSize, t.archHeight), e.z = t.z, e.y = t.y, e.x = t.x, n
}
}, {

key: "updateSlabHoleAffectedWalls",
value: function() {

    if (u.HSCore.Util.Content.isSlabOpening(this._content)) {

        if (!this._slabOpeningAffectedWallFaces) {

            var e, t, n = this._getRestoreSpec(this._content),
            a = this._resizeSpec;
            n  &&  (e = {

                xPos: n.x,
                yPos: n.y,
                xScale: n.XSize / this._content.XLength,
                yScale: n.YSize / this._content.YLength
            }), a  &&  (t = {

            xPos: a.x,
            yPos: a.y,
            xScale: a.XSize / this._content.XLength,
            yScale: a.YSize / this._content.YLength
        });
    var o = u.HSCore.Util.Opening.getSlabHoleAffectedWallFaces(this._content, e),
    i = u.HSCore.Util.Opening.getSlabHoleAffectedWallFaces(this._content, t);
    this._slabOpeningAffectedWallFaces = Array.from(new Set(o.concat(i)))
}
this._slabOpeningAffectedWallFaces.forEach((function(e) {

    e.dirtyGeometry()
}))
}
}
}, {

key: "updateSlabHoleAffectedSlabs",
value: function() {

    if (u.HSCore.Util.Content.isSlabOpening(this._content)) {

        var e = this._content.getHost();
        e  &&  e.forEachFace((function(e) {

            (e instanceof u.HSCore.Model.Ceiling  ||  e instanceof u.HSCore.Model.Floor)  &&  (e.dirtyGeometry(), u.HSCore.Paint.PaintsUtil.updateFaceMixpaint(e))
        }))
}
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "修改模型大小"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
