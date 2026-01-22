/**
 * Module: module_23601
 * Original ID: 23601
 */

(e, n, t) => {

    var r = t(194243),
    a = t(170452),
    o = String,
    i = TypeError;
    e.exports = function(e) {

        if ("object"  ==  r(e)  ||  a(e)) return e;
        throw i("Can't set " + o(e) + " as a prototype")
    }
}
