/**
 * Module: SHOW_
 * Original ID: 648358
 * Exports: SHOW_PARENT, SHOW_CHILD, SHOW_ALL
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SHOW_PARENT = t.SHOW_CHILD = t.SHOW_ALL = void 0,
t.formatStrategyKeys = function(e, t, n) {

    var i = new Set(e);
    if (t   == =  o) return e.filter((function(e) {

        var t = n[e];
        return !(t  &&  t.children  &&  t.children.every((function(e) {

            var t = e.node;
            return (0, r.isCheckDisabled)(t)  ||  i.has(t.key)
        })))
}));
if (t   == =  a) return e.filter((function(e) {

    var t = n[e],
    a = t ? t.parent : null;
    return !(a  &&  !(0, r.isCheckDisabled)(a.node)  &&  i.has(a.node.key))
}));
return e
};
var r = n(124994),
a = (t.SHOW_ALL = "SHOW_ALL", t.SHOW_PARENT = "SHOW_PARENT"),
o = t.SHOW_CHILD = "SHOW_CHILD"
}
