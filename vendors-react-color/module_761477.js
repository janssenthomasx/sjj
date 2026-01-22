/**
 * Module: module_761477
 * Original ID: 761477
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n = {
    },
r = function(r) {

    var a = e[r];
    "function"  ==  typeof a  &&  (n[r] = function() {

        return t(a.apply(void 0, arguments))
    })
};
for (var a in e) r(a);
return n
}
}
