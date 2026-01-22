/**
 * Module: ContentDimension
 * Original ID: 279861
 * Exports: ContentDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentDimension = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(635589),
u = i(n(601550)),
d = n(882243);

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return h(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var a,
r = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    s = !0,
    a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
}
}
}
}

function h(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
var m = t.ContentDimension = function(e) {

    function t(e, n, i) {

        return (0, o.default)(this, t),
        f(this, t, [e, n, i, new v(i, e)])
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "_isContentInHiddenRoom",
        value: function() {

            var e = this.context.auxOptions;
            if (e  &&  e.isCeilingEnv) {

                var t = this.entity.getUniqueParent();
                return !c.HSCore.Util.Content.getCeilingContentIn(this.entity, t)
            }
        return !1
    }
}, {

key: "_updateGizmos",
value: function() {

    var e;
    if (!this._isContentInHiddenRoom()  &&  (null   == =  (e = this.entity)  ||  void 0   == =  e ? void 0 : e.getFirstParent()) instanceof c.HSCore.Model.Layer  &&  (!this.entity  ||  !this.entity.isFlagOn(c.HSCore.Model.EntityFlagEnum.freezed))) {

        var t, n = 0,
        i = p(this.childItems);
        try {

            for (i.s(); !(t = i.n()).done;) {

                var o = t.value,
                a = this.linearDimensionGizmoDatas[n];
                this._updateChildGizmo(a, o), n++
            }
    } catch (e) {

    i.e(e)
} finally {

i.f()
}
this._updateHelperBoxs(), this._updateHelperLinears(), this.drawOutlineHelpData(this.outlineHelpData)
}
}
}, {

key: "_updateHelperBoxs",
value: function() {

    var e = 0;
    this.boxHelpLineData.forEach((function(t) {

        var n = this.BoundaryboxElement[e++];
        if (t  &&  t.instanceOf(HSConstants.ModelClass.NgContent)) {

            var i = t.bound;
            n.attr({

                x: i.left * HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
                y: -(i.top + i.height) * HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
                width: i.width * HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
                height: i.height * HSFPConstants.Constants.PIXEL_TO_M_FACTOR
            }), n.show()
    }
}), this)
}
}, {

key: "computeChildGizmoInfo",
value: function() {

    t.logger.warning("should rewrite computeChildGizmoInfo method")
}
}])
}(d.BaseDimension);
m.type = "hsw.view.svg.gizmo.ContentDimension",
m.logger = log.logger("hsw.view.svg.gizmo.ContentDimension");
var v = function(e) {

    function t(e, n) {

        return (0, o.default)(this, t),
        f(this, t, [e, n])
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "dispatch",
        value: function(e) {

            if (!c.HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)) {

                var t, n = e.data.value - e.data.oldValue,
                i = new THREE.Vector2(e.data.gizmo.start.x - e.data.gizmo.end.x, e.data.gizmo.start.y - e.data.gizmo.end.y).setLength(n),
                o = this.context.application,
                a = o.cmdManager;
                t = this.entity instanceof c.HSCore.Model.NCustomizedStructure ? a.createCommand(HSFPConstants.CommandType.MoveStructure, [this.entity, void 0, {

                        _moveonly: !0
                    }]) : this.entity instanceof c.HSCore.Model.NCustomizedBeam ? a.createCommand(HSFPConstants.CommandType.MoveBeam, [this.entity, void 0, {

                    _moveonly: !0
                }]) : this.entity instanceof c.HSCore.Model.Opening  ||  this.entity instanceof c.HSCore.Model.ParametricOpening ? a.createCommand(HSFPConstants.CommandType.MoveOpening, [this.entity]) : a.createCommand(HSFPConstants.CommandType.MoveContent, [this.entity]), a.execute(t), a.receive("moveto", {

            position: {

                x: this.entity.x + i.x,
                y: this.entity.y + i.y
            }
    }), a.complete();
var r = o.getActive2DView().gizmoManager,
s = r.getTypeGizmo(u.default);
s.length  &&  s.forEach((function(e) {

    e.cleanup(), r.removeGizmo(e)
}))
}
}
}])
}(HSApp.View.Base.DisplayController)
}
