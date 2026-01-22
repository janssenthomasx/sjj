/**
 * Module: module_27
 * Original ID: 27
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        var r,
        e,
        n,
        i,
        o,
        a,
        s;
        return e = (r = t).x64,
        n = e.Word,
        i = e.WordArray,
        o = r.algo,
        a = o.SHA512,
        s = o.SHA384 = a.extend({

            _doReset: function() {

                this._hash = new i.init([new n.init(3418070365, 3238371032), new n.init(1654270250, 914150663), new n.init(2438529370, 812702999), new n.init(355462360, 4144912697), new n.init(1731405415, 4290775857), new n.init(2394180231, 1750603025), new n.init(3675008525, 1694076839), new n.init(1203062813, 3204075428)])
            },
        _doFinalize: function() {

            var t = a._doFinalize.call(this);
            return t.sigBytes  -=  16, t
        }
}),
r.SHA384 = a._createHelper(s),
r.HmacSHA384 = a._createHmacHelper(s),
t.SHA384
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(582), e(318)) : (i = [e(7697), e(582), e(318)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
