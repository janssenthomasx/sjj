/**
 * Module: DataBuilder
 * Original ID: 122950
 * Exports: DataBuilder
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DataBuilder = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(948118),
l = t.DataBuilder = function() {

    function e() {

        (0, a.default)(this, e),
        this.strategies = void 0,
        this.strategies = r.strategies
    }
return (0, i.default)(e, [{

        key: "getStrategies",
        value: function() {

            return this.strategies
        }
}], [{

key: "getInstance",
value: function() {

    return this._instance  ||  (this._instance = new e), this._instance
}
}])
}();
l._instance = void 0
}
