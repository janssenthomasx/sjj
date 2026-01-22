/**
 * Module: module_1859
 * Original ID: 1859
 */

(e, t, i) => {

    var n,
    s = i(1986),
    o = (n = /[^.]+$/.exec(s  &&  s.keys  &&  s.keys.IE_PROTO  ||  "")) ? "Symbol(src)_1." + n : "";
    e.exports = function(e) {

        return !!o  &&  o in e
    }
}
