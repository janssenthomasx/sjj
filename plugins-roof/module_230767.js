/**
 * Module: module_230767
 * Original ID: 230767
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(999944)),
o = a(n(684190)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = a(n(104499));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t, [e])).status = void 0,
        n.rightStatus = void 0,
        n.reset = void 0,
        n.onStatusChange = void 0,
        n.onRightStatusChange = void 0,
        n.resetItem = void 0,
        n.disableClose = void 0,
        n.icon = void 0,
        n.customIcon = void 0,
        n.disableStatusClick = void 0,
        n.type = HSFPConstants.PropertyBarType.ThirdLevelNode,
        n.status = e.status,
        n.rightStatus = e.rightStatus,
        n.onStatusChange = e.onStatusChange,
        n.onRightStatusChange = e.onRightStatusChange,
        n.resetItem = e.resetItem,
        n.disableClose = e.disableClose,
        n.icon = e.icon,
        n.customIcon = e.customIcon,
        n.disableStatusClick = e.disableStatusClick,
        n
    }
return (0, l.default)(t, e),
(0, r.default)(t)
}(u.default)
}
