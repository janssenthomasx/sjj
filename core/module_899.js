/**
 * Module: module_899
 * Original ID: 899
 */

(e, t, o) => {

    var i = o(52530),
    n = String,
    r = TypeError;
    e.exports = function (e) {

        if ("object"  ==  typeof e  ||  i(e)) return e;
        throw r("Can't set " + n(e) + " as a prototype")
    }
}
