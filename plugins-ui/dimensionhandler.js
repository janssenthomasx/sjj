/**
 * Module: DimensionHandler
 * Original ID: 133171
 * Exports: DimensionHandler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DimensionHandler = void 0;
var o = i(n(684190)),
a = i(n(999944));
t.DimensionHandler = function() {

    return (0, a.default)((function e(t) {

        (0, o.default)(this, e), this._config = t
    }), [{

        key: "correctValue",
        value: function(e) {

            var t;
            return null  ! ==   (t = this._config)  &&  void 0  ! ==   t  &&  t.amendDimensionInput ? this._config.amendDimensionInput(e) : e
        }
}])
}()
}
