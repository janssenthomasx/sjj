/**
 * Module: module_488211
 * Original ID: 488211
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(282597);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}

function f(e, t, n, i) {

    var o = (0, c.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n, i, r) {

        var s,
        l = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : [];
        (0, a.default)(this, t),
        s = p(this, t, [e, n, void 0, r]),
        Array.isArray(i) ? s.contents = i : s.contents = [i],
        s.getRules(),
        s.transformContent = s.contents,
        l.length  &&  (s.transformContent = [].concat((0, o.default)(s.contents), (0, o.default)(l)));
        var c = s._getContentTransform(s.transformContent);
        return s.init(c),
        s
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "getRules",
        value: function(e) {

            var t = {

                intOnly: !1
            };
        if (e) {

            var n = e.getPrecisionConfig();
            t.intOnly = n.isIntType, t.fixedUnitType = n.dimUnitType, t.fixedDisplayDigits = n.dimPrecisionDigits, this.setConfig(n)
        }
    this.setRules(t)
}
}, {

key: "getRoomContentIn",
value: function() {

    var e = HSCore.Util.Layer.getEntityLayer(this.contents[0]),
    t = HSCore.Util.Room.getRoomContentIn(this.contents[0], e);
    if (!t  ||  !t.isFlagOn(HSCore.Model.RoomFlagEnum.dimensionOff)) return t
}
}, {

key: "onActivate",
value: function() {

    var e = this;
    f(t, "onActivate", this, 3)([]), this.contents.forEach((function(t) {

        e.signalHook.listen(t.signalDirty, e._entityDirtied)
    }))
}
}, {

key: "onValueChanged",
value: function(e) {

    this._applyValueChange(e)
}
}, {

key: "updateDimensionData",
value: function() {

    this.target = this._getContentTransform(this.transformContent), this.room  &&  f(t, "updateDimensionData", this, 3)([])
}
}, {

key: "updateDimensionDataByContent",
value: function() {

    this.target = this._getContentTransform(this.contents), this.room  &&  f(t, "updateDimensionData", this, 3)([])
}
}, {

key: "_checkContentValid",
value: function(e) {

    return this.contents.every((function(t) {

        return e.id  ! ==   t.id
    }))
}
}, {

key: "_getContentTransform",
value: function(e) {

    return 1   == =  e.length ? HSApp.Util.Entity.getEntityTransform(e[0]) : HSApp.Util.Entity.getEntityTransform(e)
}
}, {

key: "_applyValueChange",
value: function(e) {

    var t = this;
    if (!HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)) {

        var n = e.data.dim,
        i = (new THREE.Vector3).subVectors(n.end, n.start).length();
        this.updateDimensionDataByContent();
        var o = (new THREE.Vector3).subVectors(n.end, n.start).length() - i,
        a = e.data.value;
        if (n) {

            var r = function(e, n) {

                var i = (new THREE.Vector3).subVectors(e.end, e.start),
                a = i.clone().setLength(n + o),
                r = (new THREE.Vector3).subVectors(i, a),
                s = t.target.groupPosition  ||  t.target;
                return {

                    x: s.x + r.x,
                    y: s.y + r.y,
                    z: s.z + r.z
                }
        }(n, a);
    ! function(e) {

        var n = t.context.application.cmdManager;
        if (1   == =  t.contents.length) {

            var i = n.createCommand(HSFPConstants.CommandType.MoveContent, [t.contents[0]]);
            n.execute(i), n.receive("moveto", {

                position: e
            })
    } else if (t.contents.length > 1) {

    i = n.createCommand(HSFPConstants.CommandType.MoveContents, [t.contents]);
    n.execute(i), n.receive("moveto", {

        position: e
    })
}
}(r)
}
}
}
}])
}(d.Furnituredimension)
}
