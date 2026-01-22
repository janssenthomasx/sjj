/**
 * Module: module_1560
 * Original ID: 1560
 */

e => {

    var t = /\w*$/;
    e.exports = function(e) {

        var i = new e.constructor(e.source, t.exec(e));
        return i.lastIndex = e.lastIndex,
        i
    }
}
