/**
 * Module: module_184534
 * Original ID: 184534
 */

e => {

    var n = Math.ceil,
    t = Math.floor;
    e.exports = Math.trunc  ||  function(e) {

        var r = +e;
        return (r > 0 ? t : n)(r)
    }
}
