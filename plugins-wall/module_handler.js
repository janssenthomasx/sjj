/**
 * Module: module_handler
 * Original ID: handler
 */

function(e) {

    var t = n.handler.entity,
    i = t instanceof g.HSCore.Model.Cornice,
    o = t instanceof g.HSCore.Model.Baseboard,
    r = t instanceof g.HSCore.Model.Mitre;
    if (i  ||  o  ||  r) {

        var l,
        s = t.host;
        return (l = e.data).push.apply(l, (0, a.default)((0, u.getMoldingItemsV2)(s, {

            isBaseboard: o,
            isCornice: i,
            isMitre: r
        }, n.handler))),
    !0
}
return !1
}
