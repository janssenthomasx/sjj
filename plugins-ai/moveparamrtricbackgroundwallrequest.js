/**
 * Module: MoveParamrtricBackgroundWallRequest
 * Original ID: 352700
 * Exports: MoveParamrtricBackgroundWallRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveParamrtricBackgroundWallRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(77999));

function u(e, t, n) {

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
t.MoveParamrtricBackgroundWallRequest = function(e) {

    function t(e, n, a) {

        var i,
        r = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3],
        l = !(arguments.length > 4  &&  void 0  ! ==   arguments[4])  ||  arguments[4],
        s = arguments.length > 6 ? arguments[6] : void 0,
        c = arguments.length > 8  &&  void 0  ! ==   arguments[8]  &&  arguments[8];
        return (0, o.default)(this, t),
        (i = u(this, t, [e, n, a, r, l]))._targetFaceInfo = void 0,
        i._keepAutoFit = void 0,
        i._targetFaceInfo = s,
        i._keepAutoFit = c,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "customizedMove",
        value: function() {

            if (arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0]) this._content.initBackgroundWall(this._next.targetFaceInfo), this._content.parameters.isAutoFit = this._next.isAutoFit, this._content.isScalable = this._next.isScalable;
            else if (this._targetFaceInfo  &&  this._canDoAutoFit) {

                var e, t, n, a, o, i, r, l, s = {

                    outer: null   == =  (e = this._targetFaceInfo)  ||  void 0   == =  e ? void 0 : e.outer,
                    holes: null   == =  (t = this._targetFaceInfo)  ||  void 0   == =  t ? void 0 : t.holes,
                    targetFaceId: null   == =  (n = this._targetFaceInfo)  ||  void 0   == =  n ? void 0 : n.targetFaceId,
                    newOuter: this._content.parameters.isAutoFit  ||  null   == =  (a = this._content.parameters)  ||  void 0   == =  a  ||  null   == =  (a = a.targetFaceInfo)  ||  void 0   == =  a ? void 0 : a.newOuter,
                    D: null  ! ==   (o = this._targetFaceInfo)  &&  void 0  ! ==   o  &&  o.D ? null   == =  (i = this._targetFaceInfo)  ||  void 0   == =  i ? void 0 : i.D : null  ! ==   (r = this._content.parameters)  &&  void 0  ! ==   r  &&  null  ! ==   (r = r.targetFaceInfo)  &&  void 0  ! ==   r  &&  r.D ? null   == =  (l = this._content.parameters)  ||  void 0   == =  l  ||  null   == =  (l = l.targetFaceInfo)  ||  void 0   == =  l ? void 0 : l.D : void 0
                };
            this._content.initBackgroundWall(s), HSApp.App.getApp().designMetadata.get("sizeLimitUnlock")  ||  !this._targetFaceInfo.outer  ||  this._content.isSizeInRangeByTargetFaceInfo(this._targetFaceInfo)  ||  (this._content.parameters.isAutoFit = !1, this._content.isScalable = !0)
        } else {

        var c, u;
        this._content.parameters.targetFaceInfo = {

            D: null  ! ==   (c = this._content.parameters)  &&  void 0  ! ==   c  &&  null  ! ==   (c = c.targetFaceInfo)  &&  void 0  ! ==   c  &&  c.D ? null   == =  (u = this._content.parameters)  ||  void 0   == =  u  ||  null   == =  (u = u.targetFaceInfo)  ||  void 0   == =  u ? void 0 : u.D : void 0
        }, this._content.parameters.isAutoFit = this._keepAutoFit, this._content.isScalable = !this._keepAutoFit
}
this._content.dirtyClipGeometry(), this._content.dirtyFaceMaterials(), this._content.dirtyChildModels(!0, !0, !0)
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
        parent: this._content.getUniqueParent(),
        isAutoFit: this._content.parameters.isAutoFit,
        isScalable: this._content.isScalable,
        targetFaceInfo: this._content.parameters.targetFaceInfo
    }
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ParametricBackgroundWall
}
}, {

key: "getDescription",
value: function() {

    return "移动参数化背景墙"
}
}])
}(c.default)
}
