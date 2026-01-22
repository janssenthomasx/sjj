/**
 * Module: module_954015
 * Original ID: 954015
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
s = a(n(690294)),
c = n(635589),
d = a(n(565274));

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
t.default = function(e) {

    function t(e, n, a, i) {

        var r;
        return (0, o.default)(this, t),
        (r = u(this, t, [e, n, a.entity])).displayObj = void 0,
        r.app = void 0,
        r.color = void 0,
        r.elements = void 0,
        r.displayObj = a,
        r.app = e.application,
        r.color = i,
        r.elements = [],
        r
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCleanup",
        value: function() {

            var e = this;
            this.layer  &&  this.elements.length > 0  &&  (this.elements.forEach((function(t) {

                e.layer.removeChild(t)
            })), this.elements = [])
    }
}, {

key: "draw",
value: function() {

    var e = this;
    0   == =  this.elements.length  &&  this.displayObj.outline.forEach((function(t) {

        if (0  ! ==   t.length) {

            var n = e.buildFillPath(t),
            a = e.context.path(n).attr({

                "fill-opacity": .7,
                "stroke-opacity": 0,
                fill: e.color.fillColor,
                "pointer-events": "none"
            });
        e.layer  &&  (e.layer.appendChild(a), e.elements.push(a));
        var o = e.displayObj.entity.instanceOf(c.HSConstants.ModelClass.NgWall),
        i = [];
        o ? (i.push([t[1], t[2]]), i.push([t[3], t[0]])) : c.HSCore.Util.Content.isWallNiche(e.displayObj.entity) ? (i.push([t[0], t[1]]), i.push([t[2], t[3]]), i.push([t[3], t[0]])) : (i.push([t[0], t[1]]), i.push([t[2], t[3]])), i.forEach((function(t) {

            var n = e.buildFillPath(t),
            a = e.context.path(n).attr({

                stroke: e.color.strokeColor,
                "stroke-width": 2,
                "stroke-linejoin": "round",
                fill: e.color.fillColor,
                "fill-opacity": 1,
                "stroke-dasharray": o ? null : e.color.strokeDashArray
            });
        e.layer  &&  (e.layer.appendChild(a), e.elements.push(a))
    }))
}
}))
}
}, {

key: "buildFillPath",
value: function(e) {

    var t = HSFPConstants.Constants.PIXEL_TO_M_FACTOR;
    if (e) {

        var n = "";
        n  +=  "M".concat(e[0].x * t, ", ").concat(-e[0].y * t);
        for (var a = 1, o = e.length; a  <=  o; a++) {

            var i = e[a - 1],
            r = e[a % o];
            if (i.arcInfo  &&  r.arcInfo  &&  d.default.MathUtils.nearlyEqual(i.arcInfo.radius, r.arcInfo.radius)) {

                var l = i.arcInfo;
                n  +=  HSApp.Util.Wall.toSvgArc(i, r, l.center, l.radius, l.clockwise, t).slice(3).join(" ")
            } else n  +=  "L".concat(r.x * t, ", ").concat(-r.y * t)
    }
return n  +=  "Z"
}
}
}])
}(HSApp.View.Base.Gizmo)
}
