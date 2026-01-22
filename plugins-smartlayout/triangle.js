/**
 * Module: Triangle
 * Original ID: 193301
 * Exports: Triangle
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Triangle = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(866687));

function u(e, t, n) {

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
t.Triangle = function(e) {

    function t(e, n, o) {

        var i;
        return (0, a.default)(this, t),
        (i = u(this, t, [e, n, void 0, !1]))._options = void 0,
        i._options = o,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onDraw",
        value: function() {

            var e = this.context,
            t = HSFPConstants.Constants.PIXEL_TO_M_FACTOR;
            if (!this.element) {

                var n = this._options.width / 2 * t,
                o = this._options.height / 2 * t;
                this.element = e.polygon("".concat(-n, ", ").concat(-o, " ").concat(n, ", 0 ").concat(-n, ", ").concat(o)).fill(HSFPConstants.Constants.ELEVATION_WALL_HOVOR_COLOR);
                var a = (this._options.position.x  ||  0) * t,
                i = -(this._options.position.y  ||  0) * t,
                r = (new c.default.Matrix).translate(a, i);
                r = r.rotate(180 * -(this._options.rotation  ||  0) / Math.PI, 0, 0), this.element.matrix(r), this.layer.appendChild(this.element)
            }
        this.drawing  &&  !this.layer.hasChild(this.drawing)  &&  this.layer.appendChild(this.drawing)
    }
}])
}(HSApp.View.SVG.Temp)
}
