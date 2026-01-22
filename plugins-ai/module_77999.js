/**
 * Module: module_77999
 * Original ID: 77999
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
s = a(n(690294));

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
t.default = function(e) {

    function t(e, n, a) {

        var i,
        r = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3],
        l = !(arguments.length > 4  &&  void 0  ! ==   arguments[4])  ||  arguments[4];
        return (0, o.default)(this, t),
        (i = c(this, t))._content = e,
        i._previous = n,
        i._next = a,
        i._canDoAutoFit = r,
        i._hasAutoFit = l,
        i._slabOpeningAffectedWallFaces = void 0,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._moveContent()
        }
}, {

key: "_moveContent",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
    this._next  &&  this._content  &&  (void 0  ! ==   this._next.x  &&  this._content.x  ! ==   this._next.x  &&  (this._content.x = this._next.x), void 0  ! ==   this._next.y  &&  this._content.y  ! ==   this._next.y  &&  (this._content.y = this._next.y), void 0  ! ==   this._next.z  &&  this._content.z  ! ==   this._next.z  &&  (this._content.z = this._next.z), void 0  ! ==   this._next.rotation  &&  this._content.rotation  ! ==   this._next.rotation  &&  (this._content.rotation = this._next.rotation), void 0  ! ==   this._next.XRotation  &&  this._content.XRotation  ! ==   this._next.XRotation  &&  (this._content.XRotation = this._next.XRotation), void 0  ! ==   this._next.YRotation  &&  this._content.YRotation  ! ==   this._next.YRotation  &&  (this._content.YRotation = this._next.YRotation), !this._canDoAutoFit  ||  this._hasAutoFit  &&  !e  ||  HSApp.Util.Content.autoFitContent(this._next.host, this._content), this._next.host  ! ==   this._content.getHost()  &&  this._content.assignTo(this._next.host), this._next.parent  &&  !this._content.hasParent(this._next.parent)  &&  this._content.replaceParent(this._next.parent), this.customizedMove(e), this._content instanceof HSCore.Model.Opening ? this._content.build() : (this._content instanceof HSCore.Model.Opening  &&  HSCore.Util.Content.isWallOpening(this._content)  &&  (this._content.dirtyGeometry(), this._content.hostFace  &&  this._content.hostFace.dirtyGeometry()), this.updateMixPaintAndFloorGeometryOfOpening(), this.updateSlabHoleAffectedWalls()))
}
}, {

key: "customizedMove",
value: function() {
}
}, {

key: "_saveRestoreData",
value: function() {

    this._previous = {

        x: this._content.x,
        y: this._content.y,
        z: this._content.z,
        rotation: this._content.rotation,
        XRotation: this._content.XRotation,
        YRotation: this._content.YRotation,
        host: this._content.getHost(),
        parent: this._content.getUniqueParent()
    }
}
}, {

key: "_onUndoRedo",
value: function() {

    this._next = this._previous, this._saveRestoreData(), this._moveContent(!0)
}
}, {

key: "onUndo",
value: function() {

    this._onUndoRedo()
}
}, {

key: "onRedo",
value: function() {

    this._onUndoRedo()
}
}, {

key: "updateMixPaintAndFloorGeometryOfOpening",
value: function() {

    if (HSCore.Util.Content.isWallOpening(this._content)) {

        var e = this._content.hostFace;
        e  &&  e.dirtyGeometry(), this._content.updateMixPaintAndAlignFaces()
    }
if (HSCore.Util.Content.isSlabOpening(this._content)) {

    var t = this._content.getHost();
    t  &&  t.forEachFace((function(e) {

        (e instanceof HSCore.Model.Ceiling  ||  e instanceof HSCore.Model.Floor)  &&  (e.dirtyGeometry(), HSCore.Paint.PaintsUtil.updateFaceMixpaint(e))
    }))
}
}
}, {

key: "updateSlabHoleAffectedWalls",
value: function() {

    if (HSCore.Util.Content.isSlabOpening(this._content)) {

        if (!this._slabOpeningAffectedWallFaces) {

            var e = HSCore.Util.Opening.getSlabHoleAffectedWallFaces(this._content, {

                xPos: this._previous.x,
                yPos: this._previous.y
            }),
        t = HSCore.Util.Opening.getSlabHoleAffectedWallFaces(this._content, {

            xPos: this._next.x,
            yPos: this._next.y
        });
    this._slabOpeningAffectedWallFaces = Array.from(new Set(e.concat(t)))
}
this._slabOpeningAffectedWallFaces.forEach((function(e) {

    e.dirtyGeometry()
}))
}
}
}, {

key: "getDescription",
value: function() {

    return "移动物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSCore.Transaction.Request)
}
