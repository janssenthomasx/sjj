/**
 * Module: TextItem
 * Original ID: 100834
 * Exports: TextItem
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TextItem = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(866687)),
l = n(185445),
s = n(756288);
t.TextItem = function() {

    return (0, i.default)((function e(t) {

        (0, a.default)(this, e), this.context = t, this.node = void 0, this.node = t.text(), this.node.attr(s.TextAttr), this.node.node.style.textShadow = "-1px -1px 0 #ffffff, -1px 1px 0 #ffffff, 1px -1px 0 #ffffff, 1px 1px 0 #ffffff"
    }), [{

        key: "setCurve",
        value: function(e) {

            var t = (0, l.toSvgPoint)(e.getMidPt()),
            n = 1 / this.context.getScaleFactor(),
            o = (new r.default.Matrix).scale(n, n, t.x, t.y).translate(0, -12);
            this.attr({

                x: t.x,
                y: t.y,
                transform: o
            });
        var a = "";
        if (e.isArc2d()) a = "".concat((180 * e.getRange().getLength() / Math.PI).toFixed(1), "˚");
        else {

            var i = (0, l.getUnitParam)(),
            s = e.getLength() * i;
            if (HSApp.App.getApp().floorplan.displayLengthUnit   == =  HSCore.Util.Unit.LengthUnitTypeEnum.inch) {

                s  /=  12;
                var c = Math.trunc(s),
                u = Math.round(12 * (s - c));
                12   == =  u  &&  (c++, u = 0), a = "".concat(c, "' ").concat(u, '"')
            } else {

            var d = -Math.log10(i / 1e3);
            a = s.toFixed(d)
        }
}
this.node.text(a)
}
}, {

key: "attr",
value: function(e) {

    return this.node.attr(e), this
}
}, {

key: "show",
value: function() {

    this.node.show()
}
}, {

key: "hide",
value: function() {

    this.node.hide()
}
}, {

key: "dispose",
value: function() {

    this.node.remove()
}
}])
}()
}
