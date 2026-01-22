/**
 * Module: module_28094
 * Original ID: 28094
 */

(e, t, o) => {

    var i = o(7263),
    n = o(61259),
    r = o(96346),
    a = o(13818),
    s = o(40087),
    l = o(79248),
    c = n([].push),
    d = function (e) {

        var t = 1  ==  e,
        o = 2  ==  e,
        n = 3  ==  e,
        d = 4  ==  e,
        h = 6  ==  e,
        u = 7  ==  e,
        g = 5  ==  e  ||  h;
        return function (p, f, m, y) {

            for (var _, C, S = a(p), P = r(S), E = i(f, m), M = s(P), v = 0, b = y  ||  l, T = t ? b(p, M) : o  ||  u ? b(p, 0) : void 0; M > v; v++)
            if ((g  ||  v in P)  &&  (C = E(_ = P[v], v, S), e))
            if (t) T[v] = C;
            else if (C) switch (e) {

                case 3:
                return !0;
                case 5:
                return _;
                case 6:
                return v;
                case 2:
                c(T, _)
            } else switch (e) {

            case 4:
            return !1;
            case 7:
            c(T, _)
        }
    return h ? -1 : n  ||  d ? d : T
}
};
e.exports = {

    forEach: d(0),
    map: d(1),
    filter: d(2),
    some: d(3),
    every: d(4),
    find: d(5),
    findIndex: d(6),
    filterReject: d(7)
}
}
