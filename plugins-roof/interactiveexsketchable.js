/**
 * Module: InteractiveExSketchable
 * Original ID: 65942
 * Exports: InteractiveExSketchable
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.InteractiveExSketchable = void 0;
var r = a(n(797560)),
o = a(n(684190)),
i = a(n(999944)),
s = n(635589);

function l(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}
t.InteractiveExSketchable = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this._sketchData = void 0, this._sketchData = {

            background: s.HSCore.Model.RoofsDrawingSketch2dBuilder.createSuperLargeBackground(),
            faces: [],
            guidelines: []
        }
}), [{

    key: "getSketch",
    value: function() {

        return this._sketchData
    }
}, {

key: "setSketch",
value: function(e) {

    this._sketchData = e
}
}, {

key: "updateSketch",
value: function(e) {

    this._sketchData = function(e) {

        for (var t = 1; t < arguments.length; t++) {

            var n = null  !=  arguments[t] ? arguments[t] : {
            };
        t % 2 ? l(Object(n), !0).forEach((function(t) {

            (0, r.default)(e, t, n[t])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : l(Object(n)).forEach((function(t) {

        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
    }))
}
return e
}({
}, e)
}
}])
}()
}
