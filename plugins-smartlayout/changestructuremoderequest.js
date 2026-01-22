/**
 * Module: ChangeStructureModeRequest
 * Original ID: 880925
 * Exports: ChangeStructureModeRequest
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeStructureModeRequest = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(635589);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.ChangeStructureModeRequest = function(e) {

    function t(e, n) {

        var o;
        return (0, a.default)(this, t),
        (o = d(this, t))._structure = e,
        o._isWallPart = n,
        o
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, o, a, i;
            !1   == =  this._isWallPart  &&  this._structure instanceof u.HSCore.Model.NCustomizedStructure  &&  this._structure.isWallPart()  ||  !0   == =  this._isWallPart  &&  this._structure instanceof u.HSCore.Model.NCustomizedStructure  &&  !this._structure.isWallPart() ? this._structure.setStructureMode(this._isWallPart) : !0   == =  this._isWallPart  &&  this._structure instanceof u.HSCore.Model.Column  &&  this.generateStructureFromColumn(), (e = t, n = "onCommit", o = this, a = 3, i = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, o), 2 & a  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(o, e)
            } : i)([])
    }
}, {

key: "generateColumnFromStructure",
value: function() {

    var e = new u.HSCore.Model.Column;
    e.initByMeta(this._structure.metadata), e.applyLengths(this._structure.XSize, this._structure.YSize, this._structure.ZSize), e.x = this._structure.x, e.y = this._structure.y, e.z = this._structure.z, e.ZRotation = this._structure.rotation;
    var t = this._structure.parent;
    t.removeChild(this._structure), t.roomBuilder.build(), t.addChild(e);
    var n = HSApp.Selection.Manager;
    n.unselectAll(), n.select(e, {
    })
}
}, {

key: "generateStructureFromColumn",
value: function() {

    var e;
    if (this._structure instanceof u.HSCore.Model.Column  &&  this._structure.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ColumnDiyRound) ? e = new u.HSCore.Model.NCustomizedCircleColumn : this._structure instanceof u.HSCore.Model.Column  &&  this._structure.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ColumnDiySquare)  &&  (e = new u.HSCore.Model.NCustomizedSquareColumn), e) {

        e.initByMeta(this._structure.metadata), e.XLength = this._structure.XLength, e.YLength = this._structure.YLength, e.ZLength = this._structure.ZLength, e.x = this._structure.x, e.y = this._structure.y, e.z = this._structure.z, e.ZRotation = this._structure.ZRotation;
        var t = this._structure.parent;
        t.removeChild(this._structure), t.addChild(e), e.syncLayerHeight(), e.XScale = this._structure.XScale, e.YScale = this._structure.YScale, e.ZScale = this._structure.ZSize / e.ZLength, t.roomBuilder.build();
        var n = HSApp.Selection.Manager;
        n.unselectAll(), n.select(e, {
        })
}
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
