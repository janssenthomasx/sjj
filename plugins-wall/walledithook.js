/**
 * Module: WallEditHook
 * Original ID: 313424
 * Exports: WallEditHook
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallEditHook = void 0;
var a = i(n(796219)),
o = i(n(751224)),
r = i(n(684190)),
l = i(n(999944));
t.WallEditHook = function() {

    function e() {

        (0, r.default)(this, e),
        this._handlers = []
    }
return (0, l.default)(e, [{

        key: "addHandler",
        value: function(e) {

            this._handlers.push(e)
        }
}, {

key: "removeHandler",
value: function(e) {

    this._handlers.xRemove(e)
}
}, {

key: "onWallEditComplete",
value: (t = (0, o.default)(a.default.mark((function e(t) {

    var i;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return i = [], this._handlers.forEach((function(e) {

                try {

                    i.push(e.onWallEditComplete(t))
                } catch (e) {

                n.g.DEBUG
            }
    })), e.next = 1, Promise.all(i);
case 1:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return t.apply(this, arguments)
})
}], [{

key: "getInstance",
value: function() {

    return e._hook_instance  ||  (e._hook_instance = new e), e._hook_instance
}
}]);
var t
}()
}
