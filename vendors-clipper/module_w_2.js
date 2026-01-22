/**
 * Module: module_W
 * Original ID: W
 */

function(t, r) {

    return r.forEach((function(r) {

        for (var o = r.path, a = r.op, g = t, s = 0; s < o.length - 1; s++) {

            var C = I(g),
            f = o[s];
            "string"  !=  typeof f  &&  "number"  !=  typeof f  &&  (f = "" + f), 0  ! ==   C  &&  1  ! ==   C  ||  "__proto__"  ! ==   f  &&  "constructor"  ! ==   f  ||  i(24), "function"  ==  typeof g  &&  "prototype"   == =  f  &&  i(24), "object"  !=  n(g = u(g, f))  &&  i(15, o.join("/"))
        }
    var c = I(g),
    l = A(r.value),
    B = o[o.length - 1];
    switch (a) {

        case "replace":
        switch (c) {

            case 2:
            return g.set(B, l);
            case 3:
            i(16);
            default:
            return g[B] = l
        }
    case e:
    switch (c) {

        case 1:
        return "-"   == =  B ? g.push(l) : g.splice(B, 0, l);
        case 2:
        return g.set(B, l);
        case 3:
        return g.add(l);
        default:
        return g[B] = l
    }
case "remove":
switch (c) {

    case 1:
    return g.splice(B, 1);
    case 2:
    return g.delete(B);
    case 3:
    return g.delete(r.value);
    default:
    return delete g[B]
}
default:
i(17, a)
}
})),
t
}
