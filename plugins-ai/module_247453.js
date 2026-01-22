/**
 * Module: module_247453
 * Original ID: 247453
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
s = a(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t)).src = e,
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            log("todo ----- duplicate content logic here: src=".concat(this.src.ID));
            var e = this.src.clone();
            e.x = this.src.x + .5, e.y = this.src.y - .5;
            var t = this.src.parents[Object.keys(this.src.parents)[0]];
            t.hasChild(e)  &&  t.removeChild(e.ID, !0, !1), t.addChild(e), e.assignTo(null), this.dup = e, this.saved = e, this.host = e.getHost()
        }
}, {

key: "onCleanup",
value: function() {
}
}, {

key: "onReceive",
value: function(e, t) {

    this.src
}
}, {

key: "onUndo",
value: function() {

    this.src.parents[Object.keys(this.src.parents)[0]].removeChild(this.saved.ID), this.saved.assignTo(null)
}
}, {

key: "onRedo",
value: function() {

    this.src.parents[Object.keys(this.src.parents)[0]].addChild(this.saved), this.saved.assignTo(this.host)
}
}, {

key: "getDescription",
value: function() {

    return "复制物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
