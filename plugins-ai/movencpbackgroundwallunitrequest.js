/**
 * Module: MoveNCPBackgroundWallUnitRequest
 * Original ID: 992535
 * Exports: MoveNCPBackgroundWallUnitRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveNCPBackgroundWallUnitRequest = void 0;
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
t.MoveNCPBackgroundWallUnitRequest = function(e) {

    function t(e, n, a) {

        var i,
        r = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3],
        l = !(arguments.length > 4  &&  void 0  ! ==   arguments[4])  ||  arguments[4],
        s = arguments.length > 6 ? arguments[6] : void 0;
        return (0, o.default)(this, t),
        (i = u(this, t, [e, n, a, r, l]))._targetFaceInfo = void 0,
        i._targetFaceInfo = s,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "customizedMove",
        value: function() {

            if (arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0]) this._content.initBackgroundWall(this._next.targetFaceInfo);
            else if (this._targetFaceInfo) {

                var e, t, n, a, o, i, r = {

                    outer: null   == =  (e = this._targetFaceInfo)  ||  void 0   == =  e ? void 0 : e.outer,
                    holes: null   == =  (t = this._targetFaceInfo)  ||  void 0   == =  t ? void 0 : t.holes,
                    D: null  ! ==   (n = this._targetFaceInfo)  &&  void 0  ! ==   n  &&  n.D ? null   == =  (a = this._targetFaceInfo)  ||  void 0   == =  a ? void 0 : a.D : null  ! ==   (o = this._content.parameters)  &&  void 0  ! ==   o  &&  null  ! ==   (o = o.targetFaceInfo)  &&  void 0  ! ==   o  &&  o.D ? null   == =  (i = this._content.parameters)  ||  void 0   == =  i  ||  null   == =  (i = i.targetFaceInfo)  ||  void 0   == =  i ? void 0 : i.D : void 0
                };
            this._content.initBackgroundWall(r)
        } else {

        var l = _.cloneDeep(this._content.parameters);
        l.targetFaceInfo = this._content.getTargetFaceInfoBySize(), this._content.parameters = l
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
        targetFaceInfo: this._content.parameters.targetFaceInfo
    }
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ParametricBackgroundWallUnit
}
}, {

key: "getDescription",
value: function() {

    return "移动参数化背景墙单元"
}
}])
}(c.default)
}
