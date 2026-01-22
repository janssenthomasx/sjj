/**
 * Module: module_434822
 * Original ID: 434822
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
r = n(157475);
t.default = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this.floorplan = t, this.borderlinePaths = [], this.contours = [], this.innerPaths = [], this.outerPaths = [], this.innerBound = void 0, this.outerBound = void 0
    }), [{

        key: "eval",
        value: function() {

            this.borderlinePaths = r.Util.computeWallStructureBorderLines(this.floorplan), this.contours = r.Util.findContours(this.borderlinePaths);
            var e = [],
            t = [];
            this.contours.forEach((function(n) {

                e = e.concat(n.holes), t.push(n.outer)
            })), this.innerPaths = e, this.outerPaths = t, this.innerBound = this._computeBound(this.innerPaths), this.outerBound = this._computeBound(this.outerPaths), this._adjustOuterBound(this.outerBound)
    }
}, {

key: "_computeBound",
value: function(e) {

    var t = new HSCore.Util.BrepBound(1 / 0, 1 / 0, 0, 0);
    return e.forEach((function(e) {

        e.forEach((function(e) {

            t.appendPoint(e)
        }))
})), t
}
}, {

key: "_adjustOuterBound",
value: function(e) {

    function t(t) {

        var n;
        if (t.instanceOf(HSConstants.ModelClass.NgOpening)) n = r.Util.getContentBound(t, !1);
        else if (t.instanceOf(HSConstants.ModelClass.NgCornerWindow)) {

            var a = r.Util.getCornerWindowPaths(t);
            if (!a  ||  !a.outPath) return;
            var o = a.outPath;
            (t.instanceOf(HSConstants.ModelClass.NgBayWindow)  ||  t.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow))  &&  o.forEach((function(e) {

                e.x  +=  t.x, e.y  +=  t.y
            }));
        var i = HSCore.Util.Math.getBounds(o);
        if (!i) return;
        n = {

            center: {

                x: i[0] + i[2] / 2,
                y: i[1] + i[3] / 2
            },
        width: i[2],
        height: i[3],
        rotation: 0
    }
}
n  &&  r.Util.computeOutline(n.center, n.width, n.height, n.rotation).forEach((function(t) {

    e.appendPoint(t)
}))
}
this.floorplan.forEachRoom((function(e) {

    e.forEachContent(t)
})), this.floorplan.forEachContent(t)
}
}])
}()
}
