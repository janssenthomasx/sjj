/**
 * Module: module_95648
 * Original ID: 95648
 */

e => {

    var t = Math.ceil,
    o = Math.floor;
    e.exports = Math.trunc  ||  function (e) {

        var i = +e;
        return (i > 0 ? o : t)(i)
    }
}
